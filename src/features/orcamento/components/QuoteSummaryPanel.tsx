import { useEffect, useRef } from 'react';
import { NEXO_MESSAGES } from '@/content/nexo-messages';
import { quoteCopy } from '@/content/nexo-quote-copy';
import { StatusBanner } from '@/shared/ui/StatusBanner';
import { getCopyPhase } from '../domain/quote-flow';
import type { QuoteState } from '../domain/quote-types';

export function QuoteSummaryPanel({ state, onCopy }: { readonly state: QuoteState; readonly onCopy: () => void }) {
  const panelRef = useRef<HTMLElement>(null);
  const manualRef = useRef<HTMLTextAreaElement>(null);
  const { summary } = state;
  const copyPhase = getCopyPhase(state);
  const busy = copyPhase === 'copying' || copyPhase === 'blocked_pending';
  const outdated = summary.phase === 'outdated';
  const caption = summary.phase === 'updated' ? NEXO_MESSAGES.NEXO_RESUMO_ATUALIZADO : NEXO_MESSAGES.NEXO_RESUMO_PRONTO;
  const reasons = [outdated && 'resumo-desatualizado', busy && 'copia-em-andamento'].filter(Boolean).join(' ');
  const copyLabel = copyPhase === 'failed' ? NEXO_MESSAGES.NEXO_COPIA_FALHA.action_label : caption.action_label;

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const header = document.querySelector('.nexo-site-header');
    const viewport = window.visualViewport;
    const update = () => {
      const top = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingBlockStart) || 0;
      const margin = Number.parseFloat(getComputedStyle(document.documentElement).fontSize);
      const height = viewport?.height ?? window.innerHeight;
      const fits = panel.offsetHeight + top + margin <= height && (header?.getBoundingClientRect().height ?? 0) <= top;
      panel.toggleAttribute('data-sticky', fits);
    };

    const observer = new ResizeObserver(update);
    observer.observe(panel);
    if (header) observer.observe(header);
    window.addEventListener('resize', update);
    viewport?.addEventListener('resize', update);
    update();

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
      viewport?.removeEventListener('resize', update);
    };
  }, []);

  function selectManualText() {
    const field = manualRef.current;
    if (!field) return;
    field.focus();
    field.select();
  }

  return (
    <section ref={panelRef} className="nexo-summary-panel" aria-labelledby="titulo-resumo">
      <h3 id="titulo-resumo" tabIndex={-1}>{quoteCopy.summaryTitle}</h3>
      <p className="nexo-field-hint">{quoteCopy.summaryIntro}</p>

      {summary.phase === 'empty' ? (
        <div className="nexo-summary-placeholder">
          <p className="nexo-status-title">{NEXO_MESSAGES.NEXO_RESUMO_VAZIO.title}</p>
          <p>{NEXO_MESSAGES.NEXO_RESUMO_VAZIO.message}</p>
        </div>
      ) : (
        <>
          {outdated ? (
            <StatusBanner tone="warning" id="resumo-desatualizado" title={NEXO_MESSAGES.NEXO_RESUMO_DESATUALIZADO.title}>
              <p>{NEXO_MESSAGES.NEXO_RESUMO_DESATUALIZADO.message}</p>
            </StatusBanner>
          ) : <p className="nexo-status-title">{caption.title}</p>}

          {copyPhase === 'failed' ? (
            <>
              <StatusBanner tone="error" title={NEXO_MESSAGES.NEXO_COPIA_FALHA.title}>
                <p>{NEXO_MESSAGES.NEXO_COPIA_FALHA.message}</p>
              </StatusBanner>
              <div className="nexo-quote-field">
                <label htmlFor="resumo-manual">{quoteCopy.manualLabel}</label>
                <p id="instrucoes-resumo-manual" className="nexo-field-hint">{NEXO_MESSAGES.NEXO_COPIA_MANUAL.message}</p>
                <textarea
                  id="resumo-manual"
                  className="nexo-summary-text"
                  ref={manualRef}
                  readOnly
                  rows={7}
                  aria-describedby="instrucoes-resumo-manual"
                  value={summary.text}
                />
              </div>
            </>
          ) : <pre className="nexo-summary-text" data-resumo data-outdated={outdated || undefined}>{summary.text}</pre>}

          <p className="nexo-field-hint">{quoteCopy.summaryNotice}</p>
          <div className="nexo-quote-actions">
            <button
              type="button"
              className="nexo-primary-link nexo-forced-border"
              aria-disabled={outdated || busy}
              aria-busy={busy || undefined}
              aria-describedby={reasons || undefined}
              onClick={onCopy}
            >
              {copyPhase === 'copying' ? `${NEXO_MESSAGES.NEXO_COPIA_PENDENTE.title}…` : copyLabel}
            </button>
            {copyPhase === 'failed' && (
              <button type="button" className="nexo-secondary-action nexo-transition" onClick={selectManualText}>
                {NEXO_MESSAGES.NEXO_COPIA_MANUAL.action_label}
              </button>
            )}
          </div>
          {copyPhase === 'copied' && (
            <StatusBanner tone="success"><p>{NEXO_MESSAGES.NEXO_COPIA_SUCESSO.message}</p></StatusBanner>
          )}
        </>
      )}

      {copyPhase === 'copying' && <p id="copia-em-andamento" className="nexo-field-hint">{NEXO_MESSAGES.NEXO_COPIA_PENDENTE.message}</p>}
      {copyPhase === 'blocked_pending' && (
        <StatusBanner tone="warning" id="copia-em-andamento" title={NEXO_MESSAGES.NEXO_COPIA_BLOQUEADA_PENDENTE.title}>
          <p>{NEXO_MESSAGES.NEXO_COPIA_BLOQUEADA_PENDENTE.message}</p>
        </StatusBanner>
      )}
    </section>
  );
}
