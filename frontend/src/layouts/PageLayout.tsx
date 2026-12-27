import type { ReactNode } from 'react';

interface PageLayoutProps {
  title: string;
  subtitle?: string;
  /** Narrow keeps single-column content readable on large screens. */
  width?: 'full' | 'narrow';
  children: ReactNode;
}

export function PageLayout({ title, subtitle, width = 'full', children }: PageLayoutProps) {
  return (
    <div className={width === 'narrow' ? 'max-w-2xl' : undefined}>
      <header className="mb-4">
        <h1 className="text-[26px] font-extrabold lg:text-[32px]">{title}</h1>
        {subtitle && <p className="text-sm lg:text-base">{subtitle}</p>}
      </header>
      {children}
    </div>
  );
}
