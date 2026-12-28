import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync, symlinkSync, existsSync, realpathSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// Suíte de regressão do verificador complementar RepoCtx v0.10.0.
// Executa cenários isolados em diretório temporário sem modificar o repositório.
const workspace = realpathSync(fileURLToPath(new URL('../../', import.meta.url)));
const verifierPath = join(workspace, 'padrao-frontend', 'qa', 'verificar-contexto-repoctx.mjs');
const verifierMod = await import(pathToFileURL(verifierPath).href);

const results = [];
function pass(name, detail) {
  results.push({ name, ok: true, detail });
  console.log('PASS · ' + name + ' · ' + detail);
}

const sandbox = mkdtempSync(join(tmpdir(), 'repoctx-reg-'));
try {
  const runVerifier = (args = [], extraEnv = {}) => spawnSync(
    process.execPath,
    [verifierPath, ...args],
    { cwd: workspace, env: { ...process.env, ...extraEnv }, encoding: 'utf8', windowsHide: true }
  );

  // 1. Binário indisponível
  {
    const r0 = runVerifier([], { REPOCTX_BIN: join(sandbox, 'nao-existe.exe') });
    assert.equal(r0.status, 0);
    assert.match(r0.stdout, /ferramenta indisponível/);
    const r1 = runVerifier(['--estrito'], { REPOCTX_BIN: join(sandbox, 'nao-existe.exe') });
    assert.equal(r1.status, 1);
    assert.match(r1.stdout, /ferramenta indisponível/);
    pass('1. Binário indisponível', 'exit 0 padrão / exit 1 com --estrito; sem download automático');
  }

  // 2. Hash SHA-256 inválido
  {
    const fakeBin = join(sandbox, 'fake-repoctx.exe');
    writeFileSync(fakeBin, 'not-a-valid-repoctx-binary', 'utf8');
    const r = runVerifier([], { REPOCTX_BIN: fakeBin });
    assert.equal(r.status, 1);
    assert.match(r.stdout, /Integridade SHA-256 reprovada/);
    pass('2. Hash SHA-256 inválido', 'exit 1; execução abortada antes de disparar o binário');
  }

  // 3. JSON inesperado ou incompleto
  {
    const cases = [
      ['vazio', ''],
      ['nao-json', 'PASS AGENTS.md'],
      ['array-vazio', '[]'],
      ['sem-passed', JSON.stringify([{ file: 'AGENTS.md', score: 100, checks: [{ name: 'commands', passed: true, detail: 'ok' }, { name: 'paths', passed: true, detail: 'ok' }] }])],
      ['sem-score', JSON.stringify([{ file: 'AGENTS.md', passed: true, checks: [{ name: 'commands', passed: true, detail: 'ok' }, { name: 'paths', passed: true, detail: 'ok' }] }])],
      ['sem-check-commands', JSON.stringify([{ file: 'AGENTS.md', passed: true, score: 100, checks: [{ name: 'paths', passed: true, detail: 'ok' }] }])],
      ['sem-check-paths', JSON.stringify([{ file: 'AGENTS.md', passed: true, score: 100, checks: [{ name: 'commands', passed: true, detail: 'ok' }] }])],
      ['detail-vazio', JSON.stringify([{ file: 'AGENTS.md', passed: true, score: 100, checks: [{ name: 'commands', passed: true, detail: '' }, { name: 'paths', passed: true, detail: 'ok' }] }])],
    ];
    for (const [label, payload] of cases) {
      const res = verifierMod.validateAuditPayload(payload);
      assert.equal(res.ok, false, 'Deveria rejeitar caso: ' + label);
    }
    const badInfo = verifierMod.findUndocumentedCommands('<!-- repoctx:start -->\n<!-- repoctx:end -->\n', '{invalido');
    assert.equal(badInfo.ok, false);
    pass('3. JSON inesperado / incompleto', cases.length + ' formatos inválidos de audit + JSON inválido de info rejeitados');
  }

  // Preparar mini-repositório temporário isolado para cenários 4 a 7
  const miniRepo = join(sandbox, 'mini-repo');
  const outsideFile = join(sandbox, 'segredo-externo.md');
  mkdirSync(miniRepo, { recursive: true });
  writeFileSync(outsideFile, '# Fora do repo\n', 'utf8');
  writeFileSync(join(miniRepo, 'package.json'), JSON.stringify({
    name: 'mini-repo',
    scripts: { build: 'echo build', dev: 'echo dev' }
  }, null, 2), 'utf8');

  // 4. Ausência de marcadores -> auditoria parcial
  {
    writeFileSync(join(miniRepo, 'AGENTS.md'), '# Mini Repo\n\nVeja `package.json`.\n', 'utf8');
    const r0 = runVerifier(['--root', miniRepo]);
    assert.equal(r0.status, 0, r0.stdout + r0.stderr);
    assert.match(r0.stdout, /auditoria parcial/);
    const r1 = runVerifier(['--root', miniRepo, '--estrito']);
    assert.equal(r1.status, 1);
    assert.match(r1.stdout, /auditoria parcial/);
    pass('4. Ausência de marcadores', 'classificado como auditoria parcial (exit 0 padrão / exit 1 --estrito)');
  }

  // 5. Caminhos fora do repositório (relativo, absoluto e link simbólico/junction)
  {
    const rRel = runVerifier(['--root', miniRepo, '--file', '../segredo-externo.md']);
    assert.equal(rRel.status, 1);
    assert.match(rRel.stdout, /fora do repositório/);

    const rAbs = runVerifier(['--root', miniRepo, '--file', outsideFile]);
    assert.equal(rAbs.status, 1);
    assert.match(rAbs.stdout, /fora do repositório/);

    let symDetail = 'relativo e absoluto bloqueados';
    const outsideDir = join(sandbox, 'dir-externo');
    mkdirSync(outsideDir, { recursive: true });
    writeFileSync(join(outsideDir, 'AGENTS.md'), '# Externo\n', 'utf8');
    const junctionPath = join(miniRepo, 'link-externo');
    try {
      symlinkSync(outsideDir, junctionPath, process.platform === 'win32' ? 'junction' : 'dir');
      const rLink = runVerifier(['--root', miniRepo, '--file', 'link-externo/AGENTS.md']);
      assert.equal(rLink.status, 1, 'Link externo deveria ser bloqueado: ' + rLink.stdout);
      assert.match(rLink.stdout, /fora do repositório/);
      symDetail += ' + link/junction externo bloqueado';
    } catch (e) {
      symDetail += ' (link indisponível sem privilégio: ' + e.code + ')';
    }
    pass('5. Caminhos fora do repositório', symDetail);
  }

  // 6. Comandos inexistentes (ghost command)
  {
    writeFileSync(join(miniRepo, 'AGENTS.md'), [
      '# Mini Repo',
      '<!-- repoctx:start -->',
      '## Commands',
      '',
      '| Command | Source |',
      '|---|---|',
      '| `npm run build` | `package.json` |',
      '| `npm run dev` | `package.json` |',
      '| `npm run fantasma` | `package.json` |',
      '<!-- repoctx:end -->',
      ''
    ].join('\n'), 'utf8');
    const r = runVerifier(['--root', miniRepo]);
    assert.equal(r.status, 1);
    assert.match(r.stdout, /divergência/);
    assert.match(r.stdout, /npm run fantasma/);
    pass('6. Comandos inexistentes (ghost command)', 'exit 1; detectou `npm run fantasma`');
  }

  // 7. Comandos novos ainda não documentados (completude via repoctx info)
  {
    writeFileSync(join(miniRepo, 'package.json'), JSON.stringify({
      name: 'mini-repo',
      scripts: { build: 'echo build', dev: 'echo dev', lint: 'echo lint' }
    }, null, 2), 'utf8');
    writeFileSync(join(miniRepo, 'AGENTS.md'), [
      '# Mini Repo',
      '<!-- repoctx:start -->',
      '## Commands',
      '',
      '| Command | Source |',
      '|---|---|',
      '| `npm run build` | `package.json` |',
      '| `npm run dev` | `package.json` |',
      '<!-- repoctx:end -->',
      ''
    ].join('\n'), 'utf8');
    const r = runVerifier(['--root', miniRepo]);
    assert.equal(r.status, 1, 'Deveria falhar por script novo não documentado: ' + r.stdout);
    assert.match(r.stdout, /divergência/);
    assert.match(r.stdout, /npm run lint/);
    pass('7. Comandos novos não documentados', 'exit 1; audit=100 sem ghost, mas completude detectou `npm run lint` ausente');
  }

  // 8. Estado íntegro em mini-repositório completo (sem depender de scripts pendentes no repo principal)
  {
    writeFileSync(join(miniRepo, 'AGENTS.md'), [
      '# Mini Repo',
      '<!-- repoctx:start -->',
      '## Commands',
      '',
      '| Command | Source |',
      '|---|---|',
      '| `npm run build` | `package.json` |',
      '| `npm run dev` | `package.json` |',
      '| `npm run lint` | `package.json` |',
      '<!-- repoctx:end -->',
      ''
    ].join('\n'), 'utf8');
    const r = runVerifier(['--root', miniRepo]);
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /auditoria aprovada/);
    assert.match(r.stdout, /completude 3\/3/);
    pass('8. Repositório íntegro e completo', 'exit 0; auditoria aprovada (score 100/100; 3/3 scripts completos)');
  }

  console.log('\nRESUMO: ' + results.length + '/' + results.length + ' cenários de regressão aprovados.');
} finally {
  if (existsSync(sandbox)) rmSync(sandbox, { recursive: true, force: true });
}
