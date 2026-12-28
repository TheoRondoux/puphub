import type { ReactNode } from 'react';
import { IconPencil } from '@tabler/icons-react';

export interface LogEntry {
  id: number;
  title: string;
  detail: string;
}

interface LogListProps {
  entries: LogEntry[];
  /** Shown instead of the list when there is no entry. */
  empty: ReactNode;
  /** Makes the entries buttons, e.g. to edit them. */
  onSelect?: (id: number) => void;
}

/** History of recorded events (needs, walks, exercises). */
export function LogList({ entries, empty, onSelect }: LogListProps) {
  if (entries.length === 0) return empty;

  return (
    <ul className="flex flex-col gap-2">
      {entries.map((entry) => {
        const content = (
          <>
            <span className="block font-extrabold">{entry.title}</span>
            <span className="block text-[13px]">{entry.detail}</span>
          </>
        );
        return (
          <li key={entry.id} className="rounded-2xl bg-sand">
            {onSelect ? (
              <button type="button" onClick={() => onSelect(entry.id)} className="flex w-full items-center gap-3 px-3.5 py-3 text-left">
                <span className="min-w-0 flex-1">{content}</span>
                <IconPencil size={18} aria-hidden className="shrink-0" />
              </button>
            ) : (
              <div className="px-3.5 py-3">{content}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
