import type { QuoteField } from '../features/orcamento/domain/quote-types';

export const quoteCopy = {
  title: 'Monte seu pedido de orçamento',
  description: 'Organize as informações essenciais do seu projeto em quatro campos rápidos e copie o resumo do seu projeto para usar onde preferir.',
  required: 'Todos os campos são obrigatórios.',
  selectService: 'Selecionar solução',
  summaryTitle: 'Copie o resumo do seu projeto',
  summaryIntro: 'Depois de gerar o resumo, revise os dados com calma e use o botão de cópia. Se alterar qualquer campo, atualize o resumo antes de copiar.',
  summaryNotice: 'Este resumo não foi enviado automaticamente. Copie o texto para compartilhar pelo canal de sua preferência.',
  manualLabel: 'Texto completo do resumo do pedido para cópia manual',
  clear: 'Limpar formulário',
} as const;

export const quoteFieldCopy = {
  tipoServico: {
    label: 'Tipo de serviço',
    hint: 'Escolha a solução mais próxima do seu objetivo ou selecione Ainda não sei / Preciso definir.',
    placeholder: 'Selecione uma solução',
  },
  objetivoProjeto: {
    label: 'Objetivo do projeto',
    hint: 'Resuma em uma frase o que você espera alcançar (5 a 140 caracteres). Não informe dados pessoais ou sensíveis.',
  },
  descricao: {
    label: 'Descrição do projeto',
    hint: 'Explique o contexto, público e funcionalidades desejadas (20 a 1.000 caracteres). Não inclua CPF, documentos, senhas ou dados pessoais sensíveis.',
  },
  prazoDesejado: {
    label: 'Prazo desejado',
    hint: 'Indique sua expectativa de prazo para compor o resumo. Não representa garantia de entrega.',
    placeholder: 'Selecione um prazo',
  },
} satisfies Record<QuoteField, { label: string; hint: string; placeholder?: string }>;
