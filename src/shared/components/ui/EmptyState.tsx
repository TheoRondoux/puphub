import { IconPaw } from '@tabler/icons-react';
import type { ReactNode } from 'react';

/** Paw prints leading up to the circled one: position, size and angle of each. */
const prints = [
  { className: 'top-28 left-1 rotate-[38deg]', size: 30 },
  { className: 'top-[74px] left-[30px] rotate-20', size: 24 },
  { className: 'top-1.5 right-[26px] rotate-[42deg]', size: 24 },
  { className: 'top-[46px] right-0 rotate-[58deg]', size: 30 },
];

interface EmptyStateProps {
  title?: string;
  /** What is missing, and how it gets filled. */
  hint: string;
  /** Buttons that fill the page. */
  children?: ReactNode;
}

/** A page where nothing is written yet. */
export function EmptyState({ title = 'Une page toute blanche', hint, children }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center py-6 text-center">
      <div aria-hidden className="relative h-[150px] w-[220px]">
        {prints.map(({ className, size }) => (
          <IconPaw key={className} size={size} stroke={1.7} className={`absolute opacity-18 ${className}`} />
        ))}
        <span className="empty-ring absolute top-[22px] left-[54px]">
          <IconPaw size={54} stroke={1.7} />
        </span>
      </div>
      <p className="mt-4 mb-1.5 text-2xl font-extrabold">{title}</p>
      <p className="max-w-[300px] text-[15px] leading-snug">{hint}</p>
      {children && <div className="mt-5 flex w-full max-w-[340px] flex-col gap-3.5">{children}</div>}
    </div>
  );
}
