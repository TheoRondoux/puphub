import type { ReactNode } from 'react';

interface PageLayoutProps {
  title: string;
  subtitle?: string;
  /** Narrow keeps single-column content readable on tablets; large screens share one width. */
  width?: 'full' | 'narrow';
  /** Main action of the page, shown next to the title. */
  action?: ReactNode;
  children: ReactNode;
}

export function PageLayout({ title, subtitle, width = 'full', action, children }: PageLayoutProps) {
  return (
    <div className={width === 'narrow' ? 'max-w-2xl lg:max-w-none' : undefined}>
      <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[26px] font-extrabold lg:text-[32px]">{title}</h1>
          {subtitle && <p className="text-sm lg:text-base">{subtitle}</p>}
        </div>
        {action}
      </header>
      {children}
    </div>
  );
}
