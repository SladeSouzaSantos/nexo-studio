'use client';

import { useEffect, useRef, type ReactNode } from 'react';

export function StickySiteHeader({ children }: { readonly children: ReactNode }) {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const update = () => {
      const clearance = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingBlockStart);
      header.toggleAttribute('data-sticky', header.getBoundingClientRect().height <= clearance);
    };

    const observer = new ResizeObserver(update);
    observer.observe(header);
    window.addEventListener('resize', update);
    update();

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  return <header ref={headerRef} className="nexo-site-header">{children}</header>;
}
