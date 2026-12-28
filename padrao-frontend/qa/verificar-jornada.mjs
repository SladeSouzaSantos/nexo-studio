import { readFileSync, realpathSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

// Compara o registro estruturado da spec com a auditoria.
// Não decide se a evidência é verdadeira, suficiente ou se o produto passou.
const states = new Set(['passou', 'falhou', 'parcial', 'não executado', 'não aplicável']);
const idPattern = /^[A-Z][0-9]{2,}$/;
const empty = v => !v || v === '—' || v === '-';
const errors = [];
const check = (ok, message) => { if (!ok) errors.push(message); };

function readTable(text, heading, label) {
  const lines = text.split(/\r?\n/);
  const starts = lines.flatMap((line, i) => line.trim() === '## ' + heading ? [i] : []);
  if (starts.length !== 1) throw Error(label + ': esperado um único título ## ' + heading);
  let end = lines.findIndex((line, i) => i > starts[0] && /^#{1,2}\s/.test(line));
  if (end === -1) end = lines.length;
  const section = lines.slice(starts[0] + 1, end);
  const cells = line => line.trim().slice(1, -1).split('|').map(s => s.trim());
  const rows = section.filter(line => line.trim().startsWith('|'));
  const header = ['ID', 'Resultado', 'Revisão', 'Evidência', 'Pendência'];
  if (rows.length < 3 || cells(rows[0]).join('|') !== header.join('|') ||
      cells(rows[1]).length !== 5 || !cells(rows[1]).every(v => /^:?-{3,}:?$/.test(v))) {
    throw Error(label + ': tabela de resultados ausente ou malformada.');
  }
  const map = new Map();
  for (const line of rows.slice(2)) {
    const row = cells(line);
    if (!line.trim().endsWith('|') || row.length !== 5 || !idPattern.test(row[0])) {
      errors.push(label + ': linha inválida: ' + line);
      continue;
    }
    const [id, state, revision, evidence, pending] = row;
    check(!map.has(id), label + ': ID duplicado ' + id);
    check(states.has(state), label + ': resultado inválido em ' + id);
    if (['passou', 'falhou', 'parcial'].includes(state)) check(!empty(revision), label + ': revisão testada ausente em ' + id);
    if (state === 'passou') check(empty(pending), label + ': passou com pendência em ' + id);
    else check(!empty(pending), label + ': pendência ou justificativa obrigatória em ' + id);
    map.set(id, { state, revision, evidence, pending });
  }
  return map;
}

function verifyLink(value, from, audit, id, label) {
  const link = /^\[[^\]]+\]\(([^)]*)\)$/.exec(value);
  if (!link) { errors.push(label + ': link de evidência ausente em ' + id); return; }
  const [path, anchor, ...rest] = link[1].split('#');
  if (rest.length || anchor !== id.toLowerCase() || (path && /^(?:[a-z]+:|\/|\\)/i.test(path))) {
    errors.push(label + ': link local ou âncora inválida em ' + id);
    return;
  }
  try {
    const target = path ? realpathSync(resolve(dirname(from), decodeURIComponent(path))) : from;
    check(target === audit, label + ': link não aponta para a auditoria informada em ' + id);
  } catch {
    errors.push(label + ': arquivo de evidência inexistente em ' + id);
  }
}

try {
  if (process.argv.length !== 4) throw Error('Uso: node verificar-jornada.mjs <spec.md> <auditoria.md>');
  const [specPath, auditPath] = process.argv.slice(2).map(p => realpathSync(p));
  if (specPath === auditPath) throw Error('Informe dois documentos distintos.');
  const spec = readFileSync(specPath, 'utf8'), audit = readFileSync(auditPath, 'utf8');
  const s = readTable(spec, 'Resultados de aceite', 'Spec');
  const a = readTable(audit, 'Resultados consolidados', 'Auditoria');
  const criteriaSection = /^## Critérios de aceite\s*\r?\n([\s\S]*?)(?=^#{1,2} |(?![\s\S]))/m.exec(spec)?.[1] ?? '';
  const criteria = [...criteriaSection.matchAll(/^\s*-\s+(T\d{2,})\s+·\s+/gm)].map(m => m[1]);
  check(criteria.length > 0, 'Spec: nenhum critério Tnn no formato do modelo.');
  check(new Set(criteria).size === criteria.length, 'Spec: critério duplicado.');
  for (const id of criteria) check(s.has(id), 'Spec: falta resultado para ' + id);
  for (const id of s.keys()) {
    if (/^T\d+$/.test(id)) check(criteria.includes(id), 'Spec: resultado sem critério definido ' + id);
    check(a.has(id), 'Auditoria: falta resultado para ' + id);
  }
  for (const id of a.keys()) check(s.has(id), 'Spec: falta resultado para ' + id);
  for (const [id, row] of s) {
    verifyLink(row.evidence, specPath, auditPath, id, 'Spec');
    if (!a.has(id)) continue;
    const other = a.get(id);
    for (const [key, label] of [['state', 'resultado'], ['revision', 'revisão'], ['pending', 'pendência']]) {
      check(row[key] === other[key], id + ': divergência de ' + label);
    }
    verifyLink(other.evidence, auditPath, auditPath, id, 'Auditoria');
    const headings = audit.split(/\r?\n/).filter(line => line.trim() === '### ' + id);
    check(headings.length === 1, 'Auditoria: esperado um único título ### ' + id);
  }
  if (errors.length) throw Error(errors.join('\n'));
  const summary = [...states].map(state => state + ': ' + [...s.values()].filter(row => row.state === state).length).join(' · ');
  console.log('OK · coerência documental · ' + s.size + ' registros · ' + summary);
  console.log('Não comprova execução de testes, qualidade da evidência ou aprovação integral.');
} catch (e) {
  console.error('Falha na coerência documental:\n' + e.message);
  process.exitCode = 1;
}
