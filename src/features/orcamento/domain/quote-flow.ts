import { formatQuoteSummary } from './quote-summary.ts';
import type { QuoteField, QuoteState } from './quote-types.ts';
import { validateQuote, validateQuoteField } from './quote-validation.ts';

export function createQuote(): QuoteState {
  return {
    fields: { tipoServico: '', objetivoProjeto: '', descricao: '', prazoDesejado: '' },
    errors: {},
    revision: 0,
    summary: { phase: 'empty' },
    copy: { phase: 'idle' },
  };
}

export function editQuote(state: QuoteState, field: QuoteField, value: string): QuoteState {
  if (state.fields[field] === value) return state;

  const errors = { ...state.errors };
  if (errors[field]) {
    const error = validateQuoteField(field, value);
    if (error) errors[field] = error;
    else delete errors[field];
  }

  return {
    fields: { ...state.fields, [field]: value },
    errors,
    revision: state.revision + 1,
    summary: state.summary.phase === 'empty' ? state.summary : { phase: 'outdated', text: state.summary.text },
    copy: state.copy.phase === 'pending' ? state.copy : { phase: 'idle' },
  };
}

export function submitQuote(state: QuoteState): QuoteState {
  const validation = validateQuote(state.fields);
  if (!validation.ok) return { ...state, errors: validation.errors };
  if (state.summary.phase === 'ready' || state.summary.phase === 'updated') return state;

  return {
    ...state,
    errors: {},
    revision: state.revision + 1,
    summary: {
      phase: state.summary.phase === 'empty' ? 'ready' : 'updated',
      text: formatQuoteSummary(validation.values),
    },
    copy: state.copy.phase === 'pending' ? state.copy : { phase: 'idle' },
  };
}

export function clearQuote(state: QuoteState): QuoteState {
  const cleared = createQuote();
  return {
    ...cleared,
    revision: state.revision + 1,
    copy: state.copy.phase === 'pending' ? state.copy : cleared.copy,
  };
}

export function getCopyPhase(state: QuoteState): 'idle' | 'copying' | 'copied' | 'failed' | 'blocked_pending' {
  if (state.copy.phase !== 'pending') return state.copy.phase;
  return state.copy.revision === state.revision ? 'copying' : 'blocked_pending';
}
