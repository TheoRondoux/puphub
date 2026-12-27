import type { Icon } from '@tabler/icons-react';
import type { ReactNode } from 'react';

interface SectionTitleProps {
  icon?: Icon;
  className?: string;
  children: ReactNode;
}

export function SectionTitle({ icon: TitleIcon, className = '', children }: SectionTitleProps) {
  return (
    <h2 className={`flex items-center gap-2 text-xl font-extrabold ${className}`}>
      {TitleIcon && <TitleIcon size={20} aria-hidden className="text-ochre" />}
      {children}
    </h2>
  );
}
