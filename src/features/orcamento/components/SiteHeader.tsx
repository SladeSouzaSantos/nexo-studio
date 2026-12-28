import { SHELL_NAV_DESTINATIONS } from '@/content/nexo-messages';
import { ThemeToggle } from '@/shared/ui/ThemeToggle';
import { MobileMenu } from './MobileMenu';

export function SiteHeader() {
  return (
    <>
      <a href="#conteudo-principal" className="nexo-skip-link">
        Pular para o conteúdo principal
      </a>
      <header className="relative z-30 border-b border-border bg-surface lg:sticky lg:top-0">
        <div className="mx-auto flex min-h-16 w-full max-w-[75rem] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="#conteudo-principal"
            className="inline-flex min-h-11 items-center gap-2.5 rounded-control px-1 text-base font-bold tracking-tight text-foreground no-underline hover:text-brand-text"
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
            aria-label="Navegação principal"
            className="hidden items-center gap-1 lg:flex"
          >
            {SHELL_NAV_DESTINATIONS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center rounded-control px-3 py-2 text-sm font-medium text-foreground no-underline transition-colors duration-150 hover:bg-brand-tint hover:text-brand-text"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <MobileMenu items={SHELL_NAV_DESTINATIONS} />
          </div>
        </div>
      </header>
    </>
  );
}
