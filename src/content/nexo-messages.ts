import rawMessages from '../../padrao-frontend/specs/01-pedido-orcamento-mensagens.pt-BR.json';

export interface NexoMessageEntry {
  readonly title: string;
  readonly message: string;
  readonly action_label: string;
}

export type NexoMessageKey = keyof typeof rawMessages;

export const NEXO_MESSAGES: Record<NexoMessageKey, NexoMessageEntry> = rawMessages;

export interface NavDestination {
  readonly label: string;
  readonly href: `#${string}`;
}

export const SHELL_NAV_DESTINATIONS: readonly NavDestination[] = [
  { label: 'Soluções', href: '#servicos' },
  { label: 'Como trabalhamos', href: '#metodologia' },
  { label: 'Portfólio', href: '#portfolio' },
  { label: 'Perguntas frequentes', href: '#faq' },
  { label: 'Orçamento', href: '#orcamento' },
];

export const SITE_SEO_METADATA = {
  title: 'Nexo Studio | Sites, sistemas web e UI/UX Design sob medida',
  description:
    'Conheça as soluções da Nexo Studio em sites institucionais, landing pages, sistemas web e UI/UX Design. Organize seu projeto e copie o resumo do orçamento.',
} as const;
