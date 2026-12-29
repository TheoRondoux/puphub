import type { ReactNode } from 'react';
import { Link } from 'react-router';

interface PageHeaderProps {
  title: ReactNode;
  subtitle?: ReactNode;
  /** Page to go back to, on the screens reached from another one. */
  back?: { to: string; label: string };
}

export function PageHeader({ title, subtitle, back }: PageHeaderProps) {
  return (
    <header>
      {back && (
        <Link to={back.to} className="link">
          ‹ {back.label}
        </Link>
      )}
      <h1 className="title mt-1">{title}</h1>
      {subtitle && <p className="lead">{subtitle}</p>}
    </header>
  );
}

/** A single page: the phone screens, and the large screens that have only one column. */
export function PageLayout({ children, ...header }: PageHeaderProps & { children: ReactNode }) {
  return (
    <div className="w-full max-w-xl lg:px-10 lg:py-7">
      <PageHeader {...header} />
      {children}
    </div>
  );
}
