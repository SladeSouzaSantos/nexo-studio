import { quoteDeadlines, quoteLimits, quoteServices, type QuoteError, type QuoteField, type QuoteFields, type QuoteValidation } from './quote-types.ts';

function isQuoteService(value: string): value is (typeof quoteServices)[number] {
  return quoteServices.some(service => service === value);
}

function isQuoteDeadline(value: string): value is (typeof quoteDeadlines)[number] {
  return quoteDeadlines.some(deadline => deadline === value);
}

export function validateQuoteField(field: QuoteField, value: string): QuoteError | undefined {
  const length = value.trim().length;

  switch (field) {
    case 'tipoServico':
      return isQuoteService(value) ? undefined : 'NEXO_ERRO_TIPO_SERVICO';
    case 'prazoDesejado':
      return isQuoteDeadline(value) ? undefined : 'NEXO_ERRO_PRAZO_VAZIO';
    case 'objetivoProjeto':
      if (length === 0) return 'NEXO_ERRO_OBJETIVO_VAZIO';
      if (length < quoteLimits.objetivoProjeto.min || length > quoteLimits.objetivoProjeto.max) {
        return 'NEXO_ERRO_OBJETIVO_TAMANHO';
      }
      return undefined;
    case 'descricao':
      if (length === 0) return 'NEXO_ERRO_DESCRICAO_VAZIA';
      if (length < quoteLimits.descricao.min || length > quoteLimits.descricao.max) {
        return 'NEXO_ERRO_DESCRICAO_TAMANHO';
      }
      return undefined;
  }
}

export function validateQuote(fields: QuoteFields): QuoteValidation {
  const { tipoServico, objetivoProjeto, descricao, prazoDesejado } = fields;
  const errors: Partial<Record<QuoteField, QuoteError>> = {};
  const serviceValid = isQuoteService(tipoServico);
  const deadlineValid = isQuoteDeadline(prazoDesejado);
  const goalError = validateQuoteField('objetivoProjeto', objetivoProjeto);
  const descriptionError = validateQuoteField('descricao', descricao);

  if (!serviceValid) errors.tipoServico = 'NEXO_ERRO_TIPO_SERVICO';
  if (goalError) errors.objetivoProjeto = goalError;
  if (descriptionError) errors.descricao = descriptionError;
  if (!deadlineValid) errors.prazoDesejado = 'NEXO_ERRO_PRAZO_VAZIO';

  if (!serviceValid || !deadlineValid || goalError || descriptionError) return { ok: false, errors };

  return {
    ok: true,
    values: { tipoServico, objetivoProjeto: objetivoProjeto.trim(), descricao: descricao.trim(), prazoDesejado },
  };
}
