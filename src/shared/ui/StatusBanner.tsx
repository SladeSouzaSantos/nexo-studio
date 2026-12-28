import type { ReactNode } from 'react';

interface StatusBannerProps {
  readonly tone: 'info' | 'warning' | 'error' | 'success';
  readonly title?: string;
  readonly children: ReactNode;
  readonly id?: string;
}

export function StatusBanner({ tone, title, children, id }: StatusBannerProps) {
  return (
    <div className="nexo-status" data-tone={tone} id={id}>
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        {tone === 'success' ? <path d="m8 12 2.5 2.5 5.5-5.5" /> : <path d="M12 11v5m0-8h.01" />}
      </svg>
      <div>
        {title && <p className="nexo-status-title">{title}</p>}
        {children}
      </div>
    </div>
  );
}
