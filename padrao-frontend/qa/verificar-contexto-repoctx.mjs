import { existsSync, readFileSync, realpathSync, lstatSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, resolve, sep, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

// Verificador complementar somente leitura usando RepoCtx v0.10.0.
// Nunca baixa executáveis, nunca instala hooks, nunca altera AGENTS.md
// nem modifica o Contextify ou seus hashes de integridade.

const root = realpathSync(fileURLToPath(new URL('../../', import.meta.url)));
const VERSION = 'v0.10.0';

// Hashes oficiais SHA256SUMS.txt da release SrIruma/repoctx v0.10.0
export const EXPECTED_SHA256 = new Map([
  ['0653250d980696a4e97357737a1049d8383aecdc5e78275ae77aaff85387dd28', 'repoctx_windows_amd64.exe'],
  ['82c129ff288bd86207c42cec2582671630846ea7554ca80058b4de1e06006906', 'repoctx_windows_arm64.exe'],
  ['a19f689624dcfbae78a9517893cc8686ab1e7899c0f61dae73993c43edf9d43c', 'repoctx_linux_amd64'],
  ['3aff34dcbe530a653ab1a8e5e31f6430dcba3ea9fff3f558a679d19c263ed925', 'repoctx_linux_arm64'],
  ['0868a02bb034e67b48d1763f0a60b0ca434b32f3a56277a705c3024bdf502b71', 'repoctx_darwin_amd64'],
  ['29c0b329e7e3ae2745dbcbf04676c73d254f7cac267395211f09c73559d66394', 'repoctx_darwin_arm64'],
]);

function isInsideRoot(baseRoot, candidatePath) {
  const normBase = process.platform === 'win32' ? baseRoot.toLowerCase() : baseRoot;
  const normCand = process.platform === 'win32' ? candidatePath.toLowerCase() : candidatePath;
  return normCand === normBase || normCand.startsWith(normBase + sep);
}

/**
 * Restringe --file a um arquivo regular existente dentro do repositório,
 * inclusive após resolver caminhos absolutos e links simbólicos.
 */
export function resolveSafeRepoFile(repoRoot, requestedFile) {
  if (typeof requestedFile !== 'string' || !requestedFile.trim() || requestedFile.includes('\0')) {
    return { ok: false, reason: 'Caminho de --file inválido ou vazio.' };
  }
  const realRoot = realpathSync(repoRoot);
  const candidate = resolve(realRoot, requestedFile);
  if (!isInsideRoot(realRoot, candidate)) {
    return { ok: false, reason: 'Caminho de --file fora do repositório: ' + requestedFile };
  }
  if (!existsSync(candidate)) {
    return { ok: false, missing: true, reason: 'Arquivo ' + requestedFile + ' não encontrado no repositório.' };
  }
  let realTarget;
  try {
    realTarget = realpathSync(candidate);
  } catch (err) {
    return { ok: false, reason: 'Não foi possível resolver o caminho real de --file: ' + err.message };
  }
  if (!isInsideRoot(realRoot, realTarget)) {
    return {
      ok: false,
      reason: 'Link simbólico ou caminho real de --file aponta para fora do repositório: ' + requestedFile + ' -> ' + realTarget,
    };
  }
  const stat = lstatSync(realTarget);
  if (!stat.isFile()) {
    return { ok: false, reason: 'Alvo de --file não é um arquivo regular: ' + requestedFile };
  }
  const relPosix = relative(realRoot, realTarget).replaceAll('\\', '/');
  return { ok: true, path: realTarget, rel: relPosix };
}

/**
 * Valida integralmente o contrato JSON emitido por `repoctx audit --check --json`.
 * Recusa respostas vazias, incompletas, sem `passed`/`score` explícitos ou sem os checks `commands` e `paths`.
 */
export function validateAuditPayload(rawStdout) {
  if (typeof rawStdout !== 'string' || !rawStdout.trim()) {
    return { ok: false, reason: 'Resposta JSON do RepoCtx vazia.' };
  }
  let parsed;
  try {
    parsed = JSON.parse(rawStdout.trim());
  } catch {
    return { ok: false, reason: 'Resposta do RepoCtx não é JSON válido.' };
  }
  if (!Array.isArray(parsed) || parsed.length === 0) {
    return { ok: false, reason: 'Resposta JSON do RepoCtx deve ser um array não vazio.' };
  }
  const entry = parsed[0];
  if (!entry || typeof entry !== 'object' || Array.isArray(entry)) {
    return { ok: false, reason: 'Entrada de auditoria ausente ou malformada no JSON do RepoCtx.' };
  }
  if (typeof entry.file !== 'string' || !entry.file.trim()) {
    return { ok: false, reason: 'Campo obrigatório `file` ausente no JSON do RepoCtx.' };
  }
  if (typeof entry.passed !== 'boolean') {
    return { ok: false, reason: 'Campo booleano explícito `passed` ausente no JSON do RepoCtx.' };
  }
  if (typeof entry.score !== 'number' || Number.isNaN(entry.score)) {
    return { ok: false, reason: 'Campo numérico `score` ausente ou inválido no JSON do RepoCtx.' };
  }
  if (!Array.isArray(entry.checks) || entry.checks.length < 2) {
    return { ok: false, reason: 'Lista `checks` ausente ou incompleta no JSON do RepoCtx.' };
  }
  const cmdCheck = entry.checks.find(c => c && typeof c === 'object' && c.name === 'commands');
  const pathCheck = entry.checks.find(c => c && typeof c === 'object' && c.name === 'paths');
  if (!cmdCheck || !pathCheck) {
    return { ok: false, reason: 'Checks obrigatórios `commands` e `paths` não encontrados no JSON do RepoCtx.' };
  }
  for (const chk of [cmdCheck, pathCheck]) {
    if (typeof chk.passed !== 'boolean' || typeof chk.detail !== 'string' || !chk.detail.trim()) {
      return { ok: false, reason: 'Check `' + chk.name + '` sem campos válidos `passed` e `detail`.' };
    }
  }
  return { ok: true, entry, cmdCheck, pathCheck };
}

/**
 * Extrai comandos declarados na tabela entre `<!-- repoctx:start -->` e `<!-- repoctx:end -->`
 * e compara com os comandos extraídos de `repoctx info --json` para detectar scripts novos ainda não documentados.
 */
export function findUndocumentedCommands(agentsContent, infoRawStdout) {
  const blockMatch = /^[ \t]*<!--\s*repoctx:start\s*-->[ \t]*\r?\n([\s\S]*?)^[ \t]*<!--\s*repoctx:end\s*-->[ \t]*$/im.exec(agentsContent);
  if (!blockMatch) {
    return { ok: true, skipped: true, missing: [], expectedCount: 0, documentedCount: 0 };
  }
  let info;
  try {
    info = JSON.parse((infoRawStdout || '').trim());
  } catch {
    return { ok: false, reason: 'Resposta JSON inválida de `repoctx info --json`.' };
  }
  if (!info || typeof info !== 'object' || !Array.isArray(info.manifests)) {
    return { ok: false, reason: 'Campo `manifests` ausente ou inválido na saída de `repoctx info --json`.' };
  }
  const expectedCommands = [];
  for (const manifest of info.manifests) {
    if (manifest?.canonical === false) continue;
    if (!Array.isArray(manifest?.commands)) continue;
    for (const item of manifest.commands) {
      if (typeof item?.cmd === 'string' && item.cmd.trim()) {
        expectedCommands.push(item.cmd.trim());
      }
    }
  }
  const block = blockMatch[1];
  const documented = new Set();
  for (const match of block.matchAll(/^\|\s*`([^`]+)`\s*\|/gm)) {
    documented.add(match[1].trim());
  }
  const uniqueExpected = [...new Set(expectedCommands)];
  const missing = uniqueExpected.filter(cmd => !documented.has(cmd));
  return {
    ok: true,
    skipped: false,
    missing,
    expectedCount: uniqueExpected.length,
    documentedCount: documented.size,
  };
}

function parseArgs(argv) {
  const opts = { strict: false, since: null, help: false, dispensado: false, file: 'AGENTS.md', rootDir: root };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--ajuda' || arg === '--help') opts.help = true;
    else if (arg === '--estrito') opts.strict = true;
    else if (arg === '--dispensado') opts.dispensado = true;
    else if (arg === '--since') {
      if (i + 1 >= argv.length || argv[i + 1].startsWith('--')) throw new Error('Informe uma revisão Git após --since.');
      opts.since = argv[++i];
    } else if (arg.startsWith('--since=')) {
      opts.since = arg.slice('--since='.length);
    } else if (arg === '--file') {
      if (i + 1 >= argv.length || argv[i + 1].startsWith('--')) throw new Error('Informe um caminho após --file.');
      opts.file = argv[++i];
    } else if (arg.startsWith('--file=')) {
      opts.file = arg.slice('--file='.length);
    } else if (arg === '--root') {
      if (i + 1 >= argv.length || argv[i + 1].startsWith('--')) throw new Error('Informe um diretório após --root.');
      opts.rootDir = realpathSync(resolve(argv[++i]));
    } else if (arg.startsWith('--root=')) {
      opts.rootDir = realpathSync(resolve(arg.slice('--root='.length)));
    } else {
      throw new Error('Opção inválida: ' + arg + '. Use --estrito, --since <rev>, --file <arquivo>, --root <dir>, --dispensado ou --ajuda.');
    }
  }
  return opts;
}

function report(status, message, code = 0) {
  console.log('Contexto técnico (RepoCtx ' + VERSION + '): ' + status + ' · ' + message);
  process.exitCode = code;
}

function resolveBinary(repoRoot) {
  const fromEnv = process.env.REPOCTX_BIN?.trim();
  if (fromEnv) return { path: resolve(fromEnv), source: 'REPOCTX_BIN' };
  const defaultName = process.platform === 'win32' ? 'repoctx.exe' : 'repoctx';
  const localInTarget = join(repoRoot, '.tools', defaultName);
  if (existsSync(localInTarget)) return { path: localInTarget, source: '.tools/' + defaultName };
  return { path: join(root, '.tools', defaultName), source: '.tools/' + defaultName };
}

function sha256File(filePath) {
  return createHash('sha256').update(readFileSync(filePath)).digest('hex').toLowerCase();
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log(
      'Verificador complementar somente leitura via RepoCtx ' + VERSION + '.\n' +
      'Uso: node padrao-frontend/qa/verificar-contexto-repoctx.mjs [--estrito] [--since <rev>] [--file AGENTS.md] [--root <dir>] [--dispensado]\n' +
      'Variável opcional: REPOCTX_BIN=<caminho-do-executavel> (padrão: .tools/repoctx.exe no Windows ou .tools/repoctx em POSIX).\n' +
      'Nota: quando AGENTS.md referenciar node_modules/, execute npm install antes da auditoria.\n' +
      'Estados possíveis: ferramenta indisponível | verificação dispensada | auditoria parcial | divergência | auditoria aprovada.'
    );
    return;
  }

  if (opts.dispensado) {
    report(
      'verificação dispensada',
      'Verificação dispensada explicitamente pelo usuário; dispensa não equivale a aprovação de contexto técnico.',
      opts.strict ? 1 : 0
    );
    return;
  }

  const target = resolveSafeRepoFile(opts.rootDir, opts.file);
  if (!target.ok) {
    if (target.missing) {
      report(
        'verificação dispensada',
        target.reason + ' Nada foi auditado.',
        opts.strict ? 1 : 0
      );
      return;
    }
    report('divergência', target.reason, 1);
    return;
  }

  const bin = resolveBinary(opts.rootDir);
  if (!existsSync(bin.path) || !lstatSync(bin.path).isFile()) {
    report(
      'ferramenta indisponível',
      'Executável não encontrado em ' + bin.source + ' (' + bin.path + '). Nenhum download automático foi feito; forneça o binário oficial ' + VERSION + ' ou defina REPOCTX_BIN.',
      opts.strict ? 1 : 0
    );
    return;
  }

  const digest = sha256File(bin.path);
  const matchedArtifact = EXPECTED_SHA256.get(digest);
  if (!matchedArtifact) {
    report(
      'divergência',
      'Integridade SHA-256 reprovada para ' + bin.path + ' (hash ' + digest + ' não corresponde à release oficial ' + VERSION + '). Execução abortada.',
      1
    );
    return;
  }

  const agentsContent = readFileSync(target.path, 'utf8');
  const refsNodeModules = /node_modules\//.test(agentsContent);
  const hasNodeModules = existsSync(join(opts.rootDir, 'node_modules'));
  if (refsNodeModules && !hasNodeModules) {
    console.warn(
      'Aviso: ' + target.rel + ' referencia caminhos em node_modules/, mas node_modules/ não está instalado. ' +
      'Execute npm install antes da auditoria para evitar falsos alertas em caminhos gerados pelo Next.js.'
    );
  }

  const auditArgs = ['audit', opts.rootDir, '--file', target.rel, '--check', '--json'];
  if (opts.since) auditArgs.push('--since', opts.since);

  const res = spawnSync(bin.path, auditArgs, {
    cwd: opts.rootDir,
    encoding: 'utf8',
    timeout: 30000,
    maxBuffer: 4 * 1024 * 1024,
    windowsHide: true,
  });

  if (res.error) {
    report('ferramenta indisponível', 'Falha ao executar ' + bin.source + ': ' + res.error.message, 1);
    return;
  }
  if (res.stderr?.trim()) {
    console.error('Saída técnica (stderr): ' + res.stderr.trim());
  }

  const stdout = (res.stdout || '').trim();
  const validated = validateAuditPayload(stdout);
  if (!validated.ok) {
    if (stdout) console.log('Saída técnica (original): ' + stdout);
    report('divergência', 'Contrato JSON inválido do RepoCtx: ' + validated.reason + ' (código ' + res.status + ').', 1);
    return;
  }

  const { entry, cmdCheck, pathCheck } = validated;
  const commandsSkipped = /skipped/i.test(cmdCheck.detail);
  const preExisting = Number(entry.pre_existing || 0);
  const score = entry.score;

  console.log('Evidência técnica (JSON original): ' + stdout);

  if (res.status !== 0 || entry.passed !== true || score !== 100 || !cmdCheck.passed || !pathCheck.passed) {
    const extra = refsNodeModules && !hasNodeModules
      ? ' Verifique se npm install foi executado (há referências a node_modules/).'
      : '';
    report(
      'divergência',
      'Auditoria encontrou referências incorretas ou pendências em ' + target.rel + ' (score ' + score + '/100; ' +
      cmdCheck.detail + '; ' + pathCheck.detail + ').' + extra + ' Nenhuma escrita foi realizada.',
      1
    );
    return;
  }

  if (commandsSkipped || preExisting > 0) {
    const reasons = [];
    if (commandsSkipped) reasons.push('checagem de comandos ignorada por ausência de marcadores repoctx');
    if (preExisting > 0) reasons.push(preExisting + ' pendência(s) pré-existente(s) fora do escopo de --since');
    report(
      'auditoria parcial',
      target.rel + ' não apresentou referências incorretas no escopo avaliado (score ' + score + '/100), mas a cobertura foi parcial (' +
      reasons.join('; ') + '). Binário verificado: ' + matchedArtifact + ' (SHA-256 OK). Nenhuma escrita foi realizada.',
      opts.strict ? 1 : 0
    );
    return;
  }

  // Checagem complementar de completude via `repoctx info --json`:
  // diferencia ausência de referências incorretas (audit) de completude dos scripts declarados.
  const infoRes = spawnSync(bin.path, ['info', opts.rootDir, '--json'], {
    cwd: opts.rootDir,
    encoding: 'utf8',
    timeout: 30000,
    maxBuffer: 4 * 1024 * 1024,
    windowsHide: true,
  });

  if (infoRes.error || infoRes.status !== 0) {
    report(
      'divergência',
      'Falha ao verificar completude via `repoctx info --json` (código ' + infoRes.status + '). Não foi possível confirmar se há scripts novos não documentados.',
      1
    );
    return;
  }

  const completeness = findUndocumentedCommands(agentsContent, infoRes.stdout);
  if (!completeness.ok) {
    report('divergência', 'Falha ao validar completude dos comandos: ' + completeness.reason, 1);
    return;
  }

  if (completeness.missing.length > 0) {
    report(
      'divergência',
      target.rel + ' não possui comandos fantasma (audit score 100/100), mas está incompleto: comando(s) novo(s) ainda não documentado(s) no bloco repoctx: ' +
      completeness.missing.join(', ') + '. Gere o diff atualizado antes de aplicar alterações.',
      1
    );
    return;
  }

  report(
    'auditoria aprovada',
    target.rel + ' íntegro e completo (score ' + score + '/100; ' + cmdCheck.detail + '; ' + pathCheck.detail +
    '; completude ' + completeness.expectedCount + '/' + completeness.expectedCount + ' comando(s) do manifest; binário ' +
    matchedArtifact + ' verificado via SHA-256). Não substitui revisão humana, testes funcionais ou fechamento spec ↔ auditoria.',
    0
  );
}

const isEntrypoint = process.argv[1] && realpathSync(resolve(process.argv[1])) === realpathSync(fileURLToPath(import.meta.url));
if (isEntrypoint) {
  try {
    main();
  } catch (err) {
    report('divergência', err.message, 1);
  }
}
