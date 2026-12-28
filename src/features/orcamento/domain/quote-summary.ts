import type { QuoteValues } from './quote-types.ts';

export function formatQuoteSummary({ tipoServico, objetivoProjeto, descricao, prazoDesejado }: QuoteValues): string {
  return [
    'Pedido de orçamento — Nexo Studio (resumo local)',
    '',
    `Tipo de serviço: ${tipoServico}`,
    `Objetivo do projeto: ${objetivoProjeto}`,
    `Descrição do projeto: ${descricao}`,
    `Prazo desejado: ${prazoDesejado}`,
    '',
    'Observação: resumo montado localmente no site demonstrativo Nexo Studio, sem envio automático.',
  ].join('\n');
}
