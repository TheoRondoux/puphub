import type { Icon } from '@tabler/icons-react';

interface EmptyStateProps {
  Icon: Icon;
  title: string;
  /** What to do to fill the list. */
  hint?: string;
}

/** Shown in place of a list that has nothing in it yet. */
export function EmptyState({ Icon, title, hint }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-1 px-4 py-6 text-center">
      <span className="mb-1 grid size-12 place-items-center rounded-full bg-sand">
        <Icon size={24} aria-hidden />
      </span>
      <p className="font-extrabold">{title}</p>
      {hint && <p className="text-[13px]">{hint}</p>}
    </div>
  );
}
