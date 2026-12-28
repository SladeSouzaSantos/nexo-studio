import { SHELL_NAV_DESTINATIONS } from '@/content/nexo-messages';

export function SiteFooter() {
  return (
    <footer id="rodape" className="border-t border-border bg-surface">
      <div className="nexo-container flex flex-col gap-6 py-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div className="max-w-[46ch]">
            <p className="text-base font-bold tracking-tight text-foreground">
              Nexo Studio
            </p>
            <p className="mt-2 text-sm text-muted">
              Design e desenvolvimento web com foco em clareza, acessibilidade e
              interfaces bem estruturadas.
            </p>
          </div>

          <nav
            aria-label="Navegação de apoio do rodapé"
            className="flex flex-wrap gap-x-4 gap-y-2"
          >
            {SHELL_NAV_DESTINATIONS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nexo-transition inline-flex min-h-11 items-center rounded-control px-2 text-sm font-medium text-muted underline-offset-4 hover:text-brand-text hover:underline"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <p className="border-t border-border pt-6 text-sm text-muted">
          Projeto experimental e demonstrativo. Os exemplos de portfólio são
          fictícios. Esta página não utiliza cookies de rastreamento, não realiza envio automático de
          formulários e mantém os dados preenchidos apenas na sessão atual da página.
        </p>
      </div>
    </footer>
  );
}
