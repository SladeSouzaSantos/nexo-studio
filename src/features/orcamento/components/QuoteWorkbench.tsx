import type { ReactNode } from 'react';
import { NEXO_MESSAGES } from '@/content/nexo-messages';
import { quoteCopy, quoteFieldCopy } from '@/content/nexo-quote-copy';
import { StatusBanner } from '@/shared/ui/StatusBanner';
import { quoteDeadlines, quoteFieldOrder, quoteLimits, quoteServices, type QuoteError, type QuoteField, type QuoteState } from '../domain/quote-types';
import { QuoteSummaryPanel } from './QuoteSummaryPanel';

interface QuoteWorkbenchProps {
  readonly state: QuoteState;
  readonly ready: boolean;
  readonly serviceHighlighted: boolean;
  readonly onClearServiceHighlight: () => void;
  readonly onChangeField: (field: QuoteField, value: string) => void;
  readonly onSubmit: () => void;
  readonly onClear: () => void;
  readonly onCopy: () => void;
}

function Field({ field, error, children }: {
  readonly field: QuoteField;
  readonly error: QuoteError | undefined;
  readonly children: ReactNode;
}) {
  const copy = quoteFieldCopy[field];
  return (
    <div className="nexo-quote-field">
      <label htmlFor={field}>{copy.label}</label>
      <p id={`${field}-ajuda`} className="nexo-field-hint">{copy.hint}</p>
      {children}
      {error && <p id={`${field}-erro`} className="nexo-field-error">{NEXO_MESSAGES[error].message}</p>}
    </div>
  );
}

export function QuoteWorkbench({
  state,
  ready,
  serviceHighlighted,
  onClearServiceHighlight,
  onChangeField,
  onSubmit,
  onClear,
  onCopy,
}: QuoteWorkbenchProps) {
  const { fields, errors, summary } = state;
  const errorFields = quoteFieldOrder.filter(field => errors[field]);
  const privacy = NEXO_MESSAGES.NEXO_PRIVACIDADE_LOCAL;
  const validation = NEXO_MESSAGES.NEXO_VALIDACAO_SUMARIO;

  function control(field: QuoteField) {
    const description = `${field}-ajuda${field === 'descricao' ? ' descricao-contagem' : ''}${errors[field] ? ` ${field}-erro` : ''}`;
    return {
      id: field,
      name: field,
      value: fields[field],
      onChange: ({ currentTarget }: { currentTarget: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement }) => {
        onChangeField(field, currentTarget.value);
      },
      required: true,
      'aria-invalid': Boolean(errors[field]),
      'aria-describedby': description,
    };
  }

  return (
    <section id="orcamento" className="nexo-band nexo-band-subtle" aria-labelledby="titulo-orcamento" tabIndex={-1}>
      <div className="nexo-container">
        <div className="nexo-section-header">
          <p className="nexo-eyebrow">Orçamento</p>
          <h2 id="titulo-orcamento" className="nexo-section-title" tabIndex={-1}>{quoteCopy.title}</h2>
          <p className="nexo-section-intro">{quoteCopy.description}</p>
        </div>

        <div className="nexo-quote-grid">
          <form
            className="nexo-quote-form"
            aria-labelledby="titulo-orcamento"
            autoComplete="off"
            noValidate
            onSubmit={event => { event.preventDefault(); onSubmit(); }}
          >
            <noscript><p>Ative o JavaScript para montar o resumo nesta página.</p></noscript>
            {errorFields.length > 0 && (
              <div
                id="sumario-erros-orcamento"
                role="region"
                aria-labelledby="titulo-erros-orcamento"
                aria-describedby="ajuda-erros-orcamento"
                className="nexo-status nexo-error-summary"
                data-tone="error"
                tabIndex={-1}
              >
                <h3 id="titulo-erros-orcamento">{validation.title}</h3>
                <p id="ajuda-erros-orcamento">{validation.message}</p>
                <ul>
                  {errorFields.map(field => {
                    const error = errors[field];
                    return error && (
                      <li key={field}>
                        <a href={`#${field}`} onClick={event => {
                          event.preventDefault();
                          const target = document.getElementById(field);
                          target?.focus({ preventScroll: true });
                          target?.scrollIntoView({ block: 'start', behavior: 'instant' });
                        }}>
                          {NEXO_MESSAGES[error].title}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
            <StatusBanner tone="info" title={privacy.title}><p>{privacy.message}</p></StatusBanner>
            <p>{quoteCopy.required}</p>

            <fieldset className="nexo-quote-fields" disabled={!ready}>
              <Field field="tipoServico" error={errors.tipoServico}>
                <select
                  {...control('tipoServico')}
                  data-highlighted={serviceHighlighted || undefined}
                  onAnimationEnd={onClearServiceHighlight}
                >
                  <option value="">{quoteFieldCopy.tipoServico.placeholder}</option>
                  {quoteServices.map(service => <option key={service} value={service}>{service}</option>)}
                </select>
              </Field>
              <Field field="objetivoProjeto" error={errors.objetivoProjeto}>
                <input type="text" {...control('objetivoProjeto')} />
              </Field>
              <Field field="descricao" error={errors.descricao}>
                <textarea rows={5} {...control('descricao')} />
                <p id="descricao-contagem" className="nexo-field-hint">
                  {fields.descricao.trim().length.toLocaleString('pt-BR')} de {quoteLimits.descricao.max.toLocaleString('pt-BR')} caracteres
                </p>
              </Field>
              <Field field="prazoDesejado" error={errors.prazoDesejado}>
                <select {...control('prazoDesejado')}>
                  <option value="">{quoteFieldCopy.prazoDesejado.placeholder}</option>
                  {quoteDeadlines.map(deadline => <option key={deadline} value={deadline}>{deadline}</option>)}
                </select>
              </Field>
              <div className="nexo-quote-actions">
                <button type="submit" className="nexo-primary-link nexo-forced-border">
                  {summary.phase === 'empty' ? NEXO_MESSAGES.NEXO_RESUMO_VAZIO.action_label : NEXO_MESSAGES.NEXO_RESUMO_DESATUALIZADO.action_label}
                </button>
                <button type="button" className="nexo-secondary-action nexo-transition" onClick={onClear}>{quoteCopy.clear}</button>
              </div>
            </fieldset>
          </form>

          <QuoteSummaryPanel state={state} onCopy={onCopy} />
        </div>
      </div>
    </section>
  );
}
