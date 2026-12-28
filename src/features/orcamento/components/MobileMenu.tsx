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

  useEffect(() => {
    if (!open) return;

    firstLinkRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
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
    <div className="lg:hidden">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls="menu-navegacao-mobile"
        aria-label={open ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
        onClick={() => setOpen((current) => !current)}
        className="nexo-forced-border inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-control border border-control-border bg-surface px-3.5 py-2 text-sm font-semibold text-foreground transition-colors duration-150 hover:border-selected-border hover:bg-brand-tint hover:text-brand-text cursor-pointer"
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

      {open ? (
        <div
          id="menu-navegacao-mobile"
          className="absolute inset-x-0 top-full z-40 border-b border-border bg-surface shadow-overlay"
        >
          <nav
            aria-label="Navegação principal móvel"
            className="mx-auto flex w-full max-w-[75rem] flex-col gap-1 px-4 py-4 sm:px-6"
          >
            {items.map((item, index) => (
              <a
                key={item.href}
                ref={index === 0 ? firstLinkRef : undefined}
                href={item.href}
                onClick={() => setOpen(false)}
                className="inline-flex min-h-11 items-center rounded-control px-3 py-2 text-base font-medium text-foreground no-underline transition-colors duration-150 hover:bg-brand-tint hover:text-brand-text"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 border-t border-border pt-3">
              <button
                type="button"
                onClick={handleCloseAndReturnFocus}
                className="nexo-forced-border inline-flex min-h-11 w-full items-center justify-center rounded-control border border-control-border bg-surface px-4 py-2 text-sm font-semibold text-foreground transition-colors duration-150 hover:border-selected-border hover:bg-brand-tint hover:text-brand-text cursor-pointer"
              >
                Fechar menu
              </button>
            </div>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
