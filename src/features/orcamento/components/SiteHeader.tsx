import { SHELL_NAV_DESTINATIONS } from '@/content/nexo-messages';
import { ThemeToggle } from '@/shared/ui/ThemeToggle';
import { MobileMenu } from './MobileMenu';
import { StickySiteHeader } from './StickySiteHeader';

export function SiteHeader() {
  return (
    <>
      <a href="#conteudo-principal" className="nexo-skip-link">
        Pular para o conteúdo principal
      </a>
      <StickySiteHeader>
        <div className="nexo-container nexo-header-row">
          <a
            href="#conteudo-principal"
            className="nexo-transition inline-flex min-h-11 items-center gap-2.5 rounded-control px-1 text-base font-bold tracking-tight text-foreground no-underline hover:text-brand-text"
          >
            <span
              aria-hidden="true"
              className="nexo-forced-border inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary font-mono text-sm font-bold text-primary-foreground"
            >
              N
            </span>
            <span>Nexo Studio</span>
          </a>

          <nav
            id="navegacao-desktop"
            aria-label="Navegação principal"
            className="hidden items-center gap-1 lg:flex"
          >
            {SHELL_NAV_DESTINATIONS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nexo-transition inline-flex min-h-11 items-center rounded-control px-3 py-2 text-sm font-medium text-foreground no-underline hover:bg-brand-tint hover:text-brand-text"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <ThemeToggle />
          <MobileMenu items={SHELL_NAV_DESTINATIONS} />
        </div>
      </StickySiteHeader>
    </>
  );
}
