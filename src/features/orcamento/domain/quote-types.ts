import { offeredServices } from '../../../content/nexo-service-options.ts';

export const quoteServices = [...Object.values(offeredServices), 'Ainda não sei / Preciso definir'] as const;
export const quoteDeadlines = ['Até 30 dias', '1 a 3 meses', 'Mais de 3 meses', 'Sem prazo definido / A combinar'] as const;

export const quoteLimits = {
  objetivoProjeto: { min: 5, max: 140 },
  descricao: { min: 20, max: 1000 },
} as const;

export const quoteFieldOrder = ['tipoServico', 'objetivoProjeto', 'descricao', 'prazoDesejado'] as const;
export type QuoteField = (typeof quoteFieldOrder)[number];
export type QuoteFields = Readonly<Record<QuoteField, string>>;

export type QuoteValues = QuoteFields & {
  readonly tipoServico: (typeof quoteServices)[number];
  readonly prazoDesejado: (typeof quoteDeadlines)[number];
};

export type QuoteError =
  | 'NEXO_ERRO_TIPO_SERVICO'
  | 'NEXO_ERRO_OBJETIVO_VAZIO'
  | 'NEXO_ERRO_OBJETIVO_TAMANHO'
  | 'NEXO_ERRO_DESCRICAO_VAZIA'
  | 'NEXO_ERRO_DESCRICAO_TAMANHO'
  | 'NEXO_ERRO_PRAZO_VAZIO';

export type QuoteErrors = Readonly<Partial<Record<QuoteField, QuoteError>>>;

export type QuoteValidation =
  | { readonly ok: true; readonly values: QuoteValues }
  | { readonly ok: false; readonly errors: QuoteErrors };

export type QuoteSummary =
  | { readonly phase: 'empty' }
  | { readonly phase: 'ready' | 'updated' | 'outdated'; readonly text: string };

export type QuoteCopy =
  | { readonly phase: 'idle' | 'copied' | 'failed' }
  | { readonly phase: 'pending'; readonly revision: number };

export interface QuoteState {
  readonly fields: QuoteFields;
  readonly errors: QuoteErrors;
  readonly revision: number;
  readonly summary: QuoteSummary;
  readonly copy: QuoteCopy;
}
