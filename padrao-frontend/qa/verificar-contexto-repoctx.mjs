import { existsSync, readFileSync, realpathSync, lstatSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

// Verificador complementar somente leitura usando RepoCtx v0.10.0.
// Nunca baixa executáveis, nunca instala hooks, nunca altera AGENTS.md
// nem modifica o Contextify ou seus hashes de integridade.

const root = realpathSync(fileURLToPath(new URL('../../', import.meta.url)));
const VERSION = 'v0.10.0';

// Hashes oficiais SHA256SUMS.txt da release SrIruma/repoctx v0.10.0
const EXPECTED_SHA256 = new Map([
  ['0653250d980696a4e97357737a1049d8383aecdc5e78275ae77aaff85387dd28', 'repoctx_windows_amd64.exe'],
  ['82c129ff288bd86207c42cec2582671630846ea7554ca80058b4de1e06006906', 'repoctx_windows_arm64.exe'],
  ['a19f689624dcfbae78a9517893cc8686ab1e7899c0f61dae73993c43edf9d43c', 'repoctx_linux_amd64'],
  ['3aff34dcbe530a653ab1a8e5e31f6430dcba3ea9fff3f558a679d19c263ed925', 'repoctx_linux_arm64'],
  ['0868a02bb034e67b48d1763f0a60b0ca434b32f3a56277a705c3024bdf502b71', 'repoctx_darwin_amd64'],
  ['29c0b329e7e3ae2745dbcbf04676c73d254f7cac267395211f09c73559d66394', 'repoctx_darwin_arm64'],
]);

function parseArgs(argv) {
  const opts = { strict: false, since: null, help: false, dispensado: false, file: 'AGENTS.md' };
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
    } else {
      throw new Error('Opção inválida: ' + arg + '. Use --estrito, --since <rev>, --file <arquivo>, --dispensado ou --ajuda.');
    }
  }
  return opts;
}

function report(status, message, code = 0) {
  console.log('Contexto técnico (RepoCtx ' + VERSION + '): ' + status + ' · ' + message);
  process.exitCode = code;
}

function resolveBinary() {
  const fromEnv = process.env.REPOCTX_BIN?.trim();
  if (fromEnv) return { path: resolve(fromEnv), source: 'REPOCTX_BIN' };
  const defaultName = process.platform === 'win32' ? 'repoctx.exe' : 'repoctx';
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
      'Uso: node padrao-frontend/qa/verificar-contexto-repoctx.mjs [--estrito] [--since <rev>] [--file AGENTS.md] [--dispensado]\n' +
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

  const targetFile = resolve(root, opts.file);
  if (!existsSync(targetFile)) {
    report(
      'verificação dispensada',
      'Arquivo ' + opts.file + ' não encontrado no repositório; nada foi auditado.',
      opts.strict ? 1 : 0
    );
    return;
  }

  const bin = resolveBinary();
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

  const agentsContent = readFileSync(targetFile, 'utf8');
  const refsNodeModules = /node_modules\//.test(agentsContent);
  const hasNodeModules = existsSync(join(root, 'node_modules'));
  if (refsNodeModules && !hasNodeModules) {
    console.warn(
      'Aviso: ' + opts.file + ' referencia caminhos em node_modules/, mas node_modules/ não está instalado. ' +
      'Execute npm install antes da auditoria para evitar falsos alertas em caminhos gerados pelo Next.js.'
    );
  }

  const args = ['audit', root, '--file', opts.file, '--check', '--json'];
  if (opts.since) args.push('--since', opts.since);

  const res = spawnSync(bin.path, args, {
    cwd: root,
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
  let parsed;
  try {
    parsed = JSON.parse(stdout);
  } catch {
    if (stdout) console.log('Saída técnica (original): ' + stdout);
    report('divergência', 'Saída inesperada ou erro do RepoCtx (código ' + res.status + ').', 1);
    return;
  }

  const entry = Array.isArray(parsed) ? parsed[0] : parsed;
  const checks = Array.isArray(entry?.checks) ? entry.checks : [];
  const cmdCheck = checks.find(c => c.name === 'commands');
  const pathCheck = checks.find(c => c.name === 'paths');
  const commandsSkipped = Boolean(cmdCheck?.detail && /skipped/i.test(cmdCheck.detail));
  const preExisting = Number(entry?.pre_existing || 0);
  const score = entry?.score ?? 'n/d';

  console.log('Evidência técnica (JSON original): ' + stdout);

  if (res.status !== 0 || entry?.passed === false) {
    const extra = refsNodeModules && !hasNodeModules
      ? ' Verifique se npm install foi executado (há referências a node_modules/).'
      : '';
    report(
      'divergência',
      'Auditoria encontrou pendências em ' + opts.file + ' (score ' + score + '/100; ' +
      (cmdCheck?.detail || 'commands n/d') + '; ' + (pathCheck?.detail || 'paths n/d') + ').' +
      extra + ' Nenhuma escrita foi realizada.',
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
      opts.file + ' pontuou ' + score + '/100, mas a cobertura foi parcial (' + reasons.join('; ') + '). ' +
      'Binário verificado: ' + matchedArtifact + ' (SHA-256 OK). Nenhuma escrita foi realizada.',
      opts.strict ? 1 : 0
    );
    return;
  }

  report(
    'auditoria aprovada',
    opts.file + ' íntegro (score ' + score + '/100; ' + (cmdCheck?.detail || 'commands ok') + '; ' + (pathCheck?.detail || 'paths ok') +
    '; binário ' + matchedArtifact + ' verificado via SHA-256). Não substitui revisão humana, testes funcionais ou fechamento spec ↔ auditoria.',
    0
  );
}

try {
  main();
} catch (err) {
  report('divergência', err.message, 1);
}
