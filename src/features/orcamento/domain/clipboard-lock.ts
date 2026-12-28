import type { QuoteState } from './quote-types.ts';

interface QuoteAccess {
  readonly read: () => QuoteState;
  readonly commit: (state: QuoteState) => void;
}

export async function writeQuoteToClipboard(
  { read, commit }: QuoteAccess,
  write: (text: string) => Promise<void>,
): Promise<void> {
  const state = read();
  if (state.copy.phase === 'pending' || state.summary.phase === 'empty' || state.summary.phase === 'outdated') return;

  const { revision, summary } = state;
  // A trava é adquirida de forma síncrona, antes de chamar o navegador.
  commit({ ...state, copy: { phase: 'pending', revision } });

  let result: 'copied' | 'failed' = 'failed';
  try {
    await write(summary.text);
    result = 'copied';
  } catch {
    // A interface oferece o mesmo fallback para indisponibilidade e rejeição.
  } finally {
    const current = read();
    const phase = current.revision === revision ? result : 'idle';
    commit({ ...current, copy: { phase } });
  }
}
