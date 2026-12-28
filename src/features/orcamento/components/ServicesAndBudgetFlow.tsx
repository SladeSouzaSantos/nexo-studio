'use client';

import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { NEXO_MESSAGES } from '@/content/nexo-messages';
import { quoteCopy } from '@/content/nexo-quote-copy';
import type { OfferedService } from '@/content/nexo-service-options';
import { writeQuoteToClipboard } from '../domain/clipboard-lock';
import { clearQuote, createQuote, editQuote, getCopyPhase, submitQuote } from '../domain/quote-flow';
import type { QuoteField, QuoteState } from '../domain/quote-types';
import { QuoteWorkbench } from './QuoteWorkbench';

const ServiceSelection = createContext<{
  readonly ready: boolean;
  readonly selected: string;
  readonly select: (service: OfferedService) => void;
} | null>(null);

const staticSubscription = () => () => {};
const clientReady = () => true;
const serverReady = () => false;
const outdated = NEXO_MESSAGES.NEXO_RESUMO_DESATUALIZADO;

export function SelectServiceButton({ service }: { readonly service: OfferedService }) {
  const selection = useContext(ServiceSelection);
  if (!selection) throw new Error('A matriz de serviços precisa estar dentro da jornada de orçamento.');

  return (
    <button
      type="button"
      className="nexo-secondary-action nexo-transition nexo-service-select"
      disabled={!selection.ready}
      aria-label={`${quoteCopy.selectService}: ${service}`}
      aria-pressed={selection.selected === service}
      onClick={() => selection.select(service)}
    >
      {quoteCopy.selectService}
    </button>
  );
}

export function ServicesAndBudgetFlow({ children }: { readonly children: ReactNode }) {
  const hydrated = useSyncExternalStore(staticSubscription, clientReady, serverReady);
  const [state, setState] = useState(createQuote);
  const current = useRef(state);
  const [announcement, setAnnouncement] = useState({ sequence: 0, text: '' });
  const [focusRequest, setFocusRequest] = useState<{ id: string } | null>(null);
  const [serviceHighlighted, setServiceHighlighted] = useState(false);

  useLayoutEffect(() => {
    if (!focusRequest) return;
    const target = document.getElementById(focusRequest.id);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [focusRequest]);

  useEffect(() => {
    function resetRestoredPage(event: PageTransitionEvent) {
      if (!event.persisted) return;
      const cleared = clearQuote(current.current);
      current.current = cleared;
      setState(cleared);
      setAnnouncement({ sequence: 0, text: '' });
      setFocusRequest(null);
      setServiceHighlighted(false);
    }
    window.addEventListener('pageshow', resetRestoredPage);
    return () => window.removeEventListener('pageshow', resetRestoredPage);
  }, []);

  function commit(next: QuoteState) {
    // O domínio e os eventos do navegador consultam a mesma revisão antes que o React redesenhe.
    current.current = next;
    setState(next);
  }

  function announce(text: string) {
    setAnnouncement(({ sequence }) => ({ sequence: sequence + 1, text }));
  }

  function changeField(field: QuoteField, value: string) {
    if (field === 'tipoServico') setServiceHighlighted(false);
    const prior = current.current;
    const next = editQuote(prior, field, value);
    commit(next);
    if (prior.summary.phase !== 'outdated' && next.summary.phase === 'outdated') {
      announce(`${outdated.title}. ${outdated.message}`);
    }
  }

  function selectService(service: OfferedService) {
    const prior = current.current;
    const next = editQuote(prior, 'tipoServico', service);
    commit(next);
    if (window.location.hash !== '#orcamento') window.history.pushState(null, '', '#orcamento');
    setServiceHighlighted(true);
    setFocusRequest({ id: 'titulo-orcamento' });

    const selected = NEXO_MESSAGES.NEXO_SERVICO_SELECIONADO;
    const text = `${selected.title}. ${selected.message.replace('{servico}', service)}`;
    const becameOutdated = prior.summary.phase !== 'outdated' && next.summary.phase === 'outdated';
    announce(becameOutdated ? `${text} ${outdated.title}. ${outdated.message}` : text);
  }

  function generateSummary() {
    const prior = current.current;
    const next = submitQuote(prior);
    commit(next);
    if (Object.keys(next.errors).length) {
      setFocusRequest({ id: 'sumario-erros-orcamento' });
      return;
    }

    setFocusRequest({ id: 'titulo-resumo' });
    if (prior === next) return;
    const message = next.summary.phase === 'updated'
      ? NEXO_MESSAGES.NEXO_RESUMO_ATUALIZADO
      : NEXO_MESSAGES.NEXO_RESUMO_PRONTO;
    const text = `${message.title}. ${message.message}`;
    announce(getCopyPhase(next) === 'blocked_pending'
      ? `${text} ${NEXO_MESSAGES.NEXO_COPIA_BLOQUEADA_PENDENTE.message}`
      : text);
  }

  function copySummary() {
    void writeQuoteToClipboard({
      read: () => current.current,
      commit: next => {
        commit(next);
        if (next.copy.phase === 'copied') announce(NEXO_MESSAGES.NEXO_COPIA_SUCESSO.message);
        if (next.copy.phase === 'failed') {
          announce(`${NEXO_MESSAGES.NEXO_COPIA_FALHA.title}. ${NEXO_MESSAGES.NEXO_COPIA_MANUAL.message}`);
        }
      },
    }, text => navigator.clipboard.writeText(text));
  }

  function clearForm() {
    setServiceHighlighted(false);
    commit(clearQuote(current.current));
    setFocusRequest({ id: 'tipoServico' });
    announce(`${NEXO_MESSAGES.NEXO_FORMULARIO_LIMPO.title}. ${NEXO_MESSAGES.NEXO_FORMULARIO_LIMPO.message}`);
  }

  return (
    <>
      <ServiceSelection.Provider value={{ ready: hydrated, selected: state.fields.tipoServico, select: selectService }}>
        {children}
      </ServiceSelection.Provider>
      <QuoteWorkbench
        state={state}
        ready={hydrated}
        serviceHighlighted={serviceHighlighted}
        onClearServiceHighlight={() => setServiceHighlighted(false)}
        onChangeField={changeField}
        onSubmit={generateSummary}
        onClear={clearForm}
        onCopy={copySummary}
      />
      <div id="status-orcamento" className="sr-only" aria-live="polite" aria-atomic="true">
        <span key={announcement.sequence}>{announcement.text}</span>
      </div>
    </>
  );
}
