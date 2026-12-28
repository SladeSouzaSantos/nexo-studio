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
  readonly href: string;
}

/**
 * Âncoras efetivamente existentes no Incremento 1 (Fundação técnica).
 * As âncoras das seções completas (#servicos, #metodologia, #portfolio, #faq, #orcamento)
 * serão habilitadas conforme os Incrementos 2 e 3 forem implementados, evitando links quebrados.
 */
export const SHELL_NAV_DESTINATIONS: readonly NavDestination[] = [
  { label: 'Visão geral', href: '#conteudo-principal' },
  { label: 'Fundação técnica', href: '#fundacao' },
  { label: 'Sobre a demonstração', href: '#rodape' },
] as const;

export const SITE_SEO_METADATA = {
  title: 'Nexo Studio | Sites, sistemas web e UI/UX Design sob medida',
  description:
    'Conheça as soluções da Nexo Studio em sites institucionais, landing pages, sistemas web e UI/UX Design. Organize seu projeto e copie o resumo do orçamento.',
} as const;
