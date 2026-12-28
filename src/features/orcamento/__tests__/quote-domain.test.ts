import assert from 'node:assert/strict';
import test from 'node:test';
import { writeQuoteToClipboard } from '../domain/clipboard-lock.ts';
import { clearQuote, createQuote, editQuote, getCopyPhase, submitQuote } from '../domain/quote-flow.ts';
import { formatQuoteSummary } from '../domain/quote-summary.ts';
import { type QuoteFields, type QuoteState } from '../domain/quote-types.ts';
import { validateQuote } from '../domain/quote-validation.ts';

const fields = {
  tipoServico: 'Sites institucionais',
  objetivoProjeto: 'Apresentar o ateliê',
  descricao: 'Mostrar os produtos e horários de visita.',
  prazoDesejado: '1 a 3 meses',
} as const;

function fillQuote(values: QuoteFields = fields) {
  let state = createQuote();
  for (const field of ['tipoServico', 'objetivoProjeto', 'descricao', 'prazoDesejado'] as const) {
    state = editQuote(state, field, values[field]);
  }
  return state;
}

function controlledWrite() {
  let resolve!: () => void;
  let reject!: (error?: unknown) => void;
  const promise = new Promise<void>((onResolve, onReject) => {
    resolve = onResolve;
    reject = onReject;
  });
  const writes: string[] = [];
  return { writes, resolve, reject, write: (text: string) => { writes.push(text); return promise; } };
}

function copyHarness(initial = submitQuote(fillQuote())) {
  let state = initial;
  return {
    read: () => state,
    commit: (next: QuoteState) => { state = next; },
  };
}

test('rejeita campos vazios e opções fora do contrato', () => {
  assert.deepEqual(validateQuote({ tipoServico: 'inexistente', objetivoProjeto: '  ', descricao: '\t\n', prazoDesejado: 'quando possível' }), {
    ok: false,
    errors: {
      tipoServico: 'NEXO_ERRO_TIPO_SERVICO', objetivoProjeto: 'NEXO_ERRO_OBJETIVO_VAZIO',
      descricao: 'NEXO_ERRO_DESCRICAO_VAZIA', prazoDesejado: 'NEXO_ERRO_PRAZO_VAZIO',
    },
  });
  assert.equal(validateQuote(createQuote().fields).ok, false);
});

test('aceita bordas inclusivas e opções neutras após validar o texto aparado', () => {
  for (const [goal, description] of [[5, 20], [140, 1000]]) {
    const valid = validateQuote({
      tipoServico: 'Ainda não sei / Preciso definir', prazoDesejado: 'Sem prazo definido / A combinar',
      objetivoProjeto: `  ${'a'.repeat(goal)} \t`, descricao: `\n${'b'.repeat(description)} `,
    });
    assert.ok(valid.ok);
    assert.equal(valid.values.objetivoProjeto.length, goal);
    assert.equal(valid.values.descricao.length, description);
  }
});

test('valida os dois lados dos limites de objetivo e descrição', () => {
  for (const [goal, description] of [[4, 19], [141, 1001]]) {
    assert.deepEqual(validateQuote({ ...fields, objetivoProjeto: 'a'.repeat(goal), descricao: 'b'.repeat(description) }), {
      ok: false,
      errors: { objetivoProjeto: 'NEXO_ERRO_OBJETIVO_TAMANHO', descricao: 'NEXO_ERRO_DESCRICAO_TAMANHO' },
    });
  }
});

test('gera apenas os quatro campos e a observação, preservando texto e quebras internas', () => {
  const valid = validateQuote({ ...fields, descricao: '  Texto <strong>literal</strong>.\nSegunda linha.  ' });
  assert.ok(valid.ok);
  assert.equal(formatQuoteSummary(valid.values), [
    'Pedido de orçamento — Nexo Studio (resumo local)', '',
    'Tipo de serviço: Sites institucionais', 'Objetivo do projeto: Apresentar o ateliê',
    'Descrição do projeto: Texto <strong>literal</strong>.\nSegunda linha.', 'Prazo desejado: 1 a 3 meses', '',
    'Observação: resumo montado localmente no site demonstrativo Nexo Studio, sem envio automático.',
  ].join('\n'));
});

test('mantém dados válidos, remove erros corrigidos e gera um único resumo', () => {
  const invalid = submitQuote(fillQuote({ ...fields, objetivoProjeto: '', descricao: 'Curta' }));
  assert.equal(invalid.summary.phase, 'empty');
  assert.equal(invalid.fields.prazoDesejado, fields.prazoDesejado);
  assert.deepEqual(Object.keys(invalid.errors), ['objetivoProjeto', 'descricao']);
  const goalFixed = editQuote(invalid, 'objetivoProjeto', fields.objetivoProjeto);
  assert.deepEqual(Object.keys(goalFixed.errors), ['descricao']);
  const ready = submitQuote(editQuote(goalFixed, 'descricao', fields.descricao));
  assert.equal(ready.summary.phase, 'ready');
  assert.deepEqual(ready.errors, {});
  assert.equal(submitQuote(ready), ready);
});

test('pré-seleção mantém os três demais campos e edição torna o resumo desatualizado até regerar', () => {
  const ready = submitQuote(fillQuote());
  assert.equal(editQuote(ready, 'tipoServico', fields.tipoServico), ready);
  const edited = editQuote(ready, 'tipoServico', 'Landing pages');
  assert.deepEqual(edited.fields, { ...fields, tipoServico: 'Landing pages' });
  assert.equal(edited.summary.phase, 'outdated');
  assert.equal(editQuote(edited, 'tipoServico', fields.tipoServico).summary.phase, 'outdated');
  const updated = submitQuote(edited);
  assert.equal(updated.summary.phase, 'updated');
  assert.ok(updated.revision > ready.revision);
  assert.equal(clearQuote(updated).summary.phase, 'empty');
});

test('bloqueia cópia de resumo ausente ou desatualizado antes de chamar o adaptador', async () => {
  const controlled = controlledWrite();
  const state = copyHarness(createQuote());
  await writeQuoteToClipboard(state, controlled.write);
  state.commit(editQuote(submitQuote(fillQuote()), 'tipoServico', 'Sistemas web'));
  await writeQuoteToClipboard(state, controlled.write);
  assert.deepEqual(controlled.writes, []);
});

test('repetição em voo preserva a tentativa vigente e os próximos cliques podem copiar de novo', async () => {
  const controlled = controlledWrite();
  const state = copyHarness();
  const pending = writeQuoteToClipboard(state, controlled.write);
  const busyState = state.read();
  assert.equal(getCopyPhase(busyState), 'copying');
  await writeQuoteToClipboard(state, controlled.write);
  assert.equal(state.read(), busyState);
  assert.equal(controlled.writes.length, 1);
  controlled.resolve();
  await pending;
  assert.equal(getCopyPhase(state.read()), 'copied');
  await writeQuoteToClipboard(state, controlled.write);
  assert.equal(controlled.writes.length, 2);
});

for (const settlement of ['resolve', 'reject'] as const) {
  test(`edição + atualização preservam a trava até ${settlement} da tentativa obsoleta`, async () => {
    const controlled = controlledWrite();
    const state = copyHarness();
    const pending = writeQuoteToClipboard(state, controlled.write);
    const oldText = controlled.writes[0];
    state.commit(editQuote(state.read(), 'tipoServico', 'Landing pages'));
    assert.equal(state.read().summary.phase, 'outdated');
    assert.equal(getCopyPhase(state.read()), 'blocked_pending');
    state.commit(submitQuote(state.read()));
    const revision = state.read().revision;
    assert.equal(state.read().summary.phase, 'updated');
    await writeQuoteToClipboard(state, controlled.write);
    assert.deepEqual(controlled.writes, [oldText]);
    controlled[settlement]();
    await pending;
    assert.equal(state.read().revision, revision);
    assert.equal(getCopyPhase(state.read()), 'idle');
    await writeQuoteToClipboard(state, controlled.write);
    assert.match(controlled.writes[1], /Tipo de serviço: Landing pages/);
    assert.doesNotMatch(oldText, /Landing pages/);
  });
}

test('limpar e gerar novamente preserva a trava e descarta o sucesso tardio', async () => {
  const controlled = controlledWrite();
  const state = copyHarness();
  const pending = writeQuoteToClipboard(state, controlled.write);
  state.commit(clearQuote(state.read()));
  assert.deepEqual(state.read().fields, createQuote().fields);
  assert.deepEqual(state.read().errors, {});
  assert.equal(state.read().summary.phase, 'empty');
  assert.equal(getCopyPhase(state.read()), 'blocked_pending');
  for (const field of ['tipoServico', 'objetivoProjeto', 'descricao', 'prazoDesejado'] as const) {
    state.commit(editQuote(state.read(), field, fields[field]));
  }
  state.commit(submitQuote(state.read()));
  await writeQuoteToClipboard(state, controlled.write);
  assert.equal(controlled.writes.length, 1);
  controlled.resolve();
  await pending;
  assert.equal(getCopyPhase(state.read()), 'idle');
  assert.equal(state.read().summary.phase, 'ready');
});

test('falha de cópia na revisão vigente libera uma nova tentativa', async () => {
  const state = copyHarness();
  await writeQuoteToClipboard(state, () => { throw new Error('Clipboard indisponível'); });
  assert.equal(getCopyPhase(state.read()), 'failed');
  const controlled = controlledWrite();
  const pending = writeQuoteToClipboard(state, controlled.write);
  controlled.reject(new Error('Permissão negada'));
  await pending;
  assert.equal(getCopyPhase(state.read()), 'failed');
  await writeQuoteToClipboard(state, async () => {});
  assert.equal(getCopyPhase(state.read()), 'copied');
});
