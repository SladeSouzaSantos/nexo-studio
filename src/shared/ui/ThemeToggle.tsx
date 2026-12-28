'use client';

import { useState, useSyncExternalStore } from 'react';
import { NEXO_MESSAGES } from '@/content/nexo-messages';

const THEME_STORAGE_KEY = 'nexo-theme';
const THEME_EVENT = 'nexo-theme-change';

function readDomTheme(): 'dark' | 'light' {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function subscribeTheme(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => callback();
  window.addEventListener(THEME_EVENT, handler);
  return () => window.removeEventListener(THEME_EVENT, handler);
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, readDomTheme, () => 'light');
  const [announcement, setAnnouncement] = useState('');

  const isDark = theme === 'dark';

  function handleToggle() {
    const nextTheme: 'dark' | 'light' = isDark ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;

    let persisted = false;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      persisted = true;
    } catch {
      persisted = false;
    }

    window.dispatchEvent(new Event(THEME_EVENT));

    const entry =
      nextTheme === 'dark'
        ? persisted
          ? NEXO_MESSAGES.NEXO_TEMA_ESCURO_ATIVO
          : NEXO_MESSAGES.NEXO_TEMA_ESCURO_SESSAO
        : persisted
          ? NEXO_MESSAGES.NEXO_TEMA_CLARO_ATIVO
          : NEXO_MESSAGES.NEXO_TEMA_CLARO_SESSAO;

    setAnnouncement(`${entry.title}. ${entry.message}`);
  }

  return (
    <div className="inline-flex items-center">
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={isDark}
        className="nexo-transition nexo-forced-border inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-control border border-control-border bg-surface px-3.5 py-2 text-sm font-semibold text-foreground hover:border-selected-border hover:bg-brand-tint hover:text-brand-text aria-pressed:border-selected-border aria-pressed:bg-brand-tint aria-pressed:text-brand-text"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className="nexo-theme-icon shrink-0"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor" />
        </svg>
        <span>Tema escuro</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </span>
    </div>
  );
}
