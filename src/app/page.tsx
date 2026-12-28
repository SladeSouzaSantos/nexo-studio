import { SiteHeader } from '@/features/orcamento/components/SiteHeader';
import { SiteFooter } from '@/features/orcamento/components/SiteFooter';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <main
        id="conteudo-principal"
        tabIndex={-1}
        className="mx-auto w-full max-w-[75rem] flex-1 px-4 py-12 sm:px-6 lg:px-8 lg:py-20"
      >
        <section aria-labelledby="titulo-abertura" className="border-b border-border pb-12 lg:pb-16">
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-brand-text">
            Nexo Studio · Projeto demonstrativo de design e desenvolvimento web
          </p>
          <h1
            id="titulo-abertura"
            className="mt-4 max-w-[22ch] text-[clamp(2rem,4.2vw,3.25rem)] font-bold leading-[1.12] tracking-[-0.03em] text-foreground"
          >
            Sites e sistemas web para apresentar seu negócio e organizar sua
            operação.
          </h1>
          <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-muted">
            Projetamos sites institucionais, landing pages, sistemas web e
            interfaces de UI/UX Design com foco em leitura confortável, acesso
            por qualquer dispositivo e manutenção simples. Este site é uma
            demonstração experimental da Nexo Studio: explore a proposta e monte
            o resumo do seu pedido de orçamento em poucos passos.
          </p>
        </section>

        <section
          id="fundacao"
          aria-labelledby="titulo-fundacao"
          className="pt-12 lg:pt-16"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-brand-text">
            Incremento 1 · Fundação técnica
          </p>
          <h2
            id="titulo-fundacao"
            className="mt-3 text-[clamp(1.5rem,2.8vw,2.25rem)] font-semibold leading-[1.2] tracking-[-0.02em] text-foreground"
          >
            Estrutura inicial pronta para evoluir por incrementos
          </h2>
          <p className="mt-4 max-w-[62ch] text-base text-muted">
            Esta entrega inicial estabelece o layout global, a tipografia, os
            metadados de SEO, a fonte única de tokens da Nexo Studio nos temas
            claro e escuro, o cabeçalho com navegação responsiva acessível, o
            link para pular ao conteúdo e o rodapé institucional.
          </p>

          <div
            role="note"
            className="nexo-forced-border mt-8 max-w-[62ch] rounded-xl border border-border border-l-4 border-l-info bg-info-bg p-5"
          >
            <p className="text-sm font-semibold text-info">
              Próximas etapas planejadas
            </p>
            <p className="mt-1.5 text-sm text-foreground">
              As seções completas de soluções, diferenciais, metodologia,
              portfólio demonstrativo fictício e perguntas frequentes entram no
              Incremento 2. O formulário de pedido de orçamento com resumo e
              cópia local entra no Incremento 3. Nenhum botão ou link inativo
              foi exibido antes da sua implementação correspondente.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
