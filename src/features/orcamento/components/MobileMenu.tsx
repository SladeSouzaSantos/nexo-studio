'use client';

import { useEffect, useRef, useState } from 'react';
import type { NavDestination } from '@/content/nexo-messages';

interface MobileMenuProps {
  readonly items: readonly NavDestination[];
}

export function MobileMenu({ items }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;

    firstLinkRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      const active = document.activeElement;
      if (event.key === 'Escape' && (triggerRef.current === active || panelRef.current?.contains(active))) {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    const mediaQuery = window.matchMedia('(min-width: 64rem)');
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        const active = document.activeElement;
        if (active === triggerRef.current || panelRef.current?.contains(active)) {
          const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('#navegacao-desktop a'));
          const equivalent = links.find(link => active instanceof HTMLAnchorElement && link.hash === active.hash);
          (equivalent ?? links[0])?.focus();
        }
        setOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    mediaQuery.addEventListener('change', handleViewportChange);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      mediaQuery.removeEventListener('change', handleViewportChange);
    };
  }, [open]);

  function handleCloseAndReturnFocus() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="menu-navegacao-mobile"
        aria-label={open ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
        onClick={() => setOpen((current) => !current)}
        className="nexo-transition nexo-forced-border inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-control border border-control-border bg-surface px-3.5 py-2 text-sm font-semibold text-foreground hover:border-selected-border hover:bg-brand-tint hover:text-brand-text lg:hidden"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        >
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
        <span>{open ? 'Fechar' : 'Menu'}</span>
      </button>

      <nav
        ref={panelRef}
        id="menu-navegacao-mobile"
        hidden={!open}
        aria-label="Navegação principal móvel"
        className="nexo-mobile-nav"
      >
        {items.map((item, index) => (
          <a
            key={item.href}
            ref={index === 0 ? firstLinkRef : undefined}
            href={item.href}
            onClick={() => {
              document.getElementById(item.href.slice(1))?.focus({ preventScroll: true });
              setOpen(false);
            }}
            className="nexo-transition inline-flex min-h-11 items-center rounded-control px-3 py-2 text-base font-medium text-foreground no-underline hover:bg-brand-tint hover:text-brand-text"
          >
            {item.label}
          </a>
        ))}
        <div className="mt-2 border-t border-border pt-3">
          <button
            type="button"
            onClick={handleCloseAndReturnFocus}
            className="nexo-transition nexo-forced-border inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-control border border-control-border bg-surface px-4 py-2 text-sm font-semibold text-foreground hover:border-selected-border hover:bg-brand-tint hover:text-brand-text"
          >
            Fechar menu
          </button>
        </div>
      </nav>
    </>
  );
}
