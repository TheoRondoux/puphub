import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import type { ReactNode } from 'react';
import { Button } from '@/shared/components/ui/Button';
import { LogList, type LogEntry } from '@/shared/components/ui/LogList';
import { formatDayMonth, formatLongDate, getDatePart, getTimePart, toIsoDate } from '@/shared/lib/format';
import type { Week } from '@/shared/lib/useWeek';

export interface HistoryEntry extends LogEntry {
  /** When it happened, as sent by the back end. */
  at: string;
}

interface WeekHistoryProps {
  week: Week;
  /** Undefined until they are received. */
  entries: HistoryEntry[] | undefined;
  /** Shown instead of the days when there is no entry. */
  empty: ReactNode;
  onSelect: (id: number) => void;
  /** Figures about the period, shown under its dates. */
  summary?: ReactNode;
}

function formatDayTitle(date: string) {
  const now = new Date();
  if (date === toIsoDate(now)) return "Aujourd'hui";
  if (date === toIsoDate(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1))) return 'Hier';
  return formatLongDate(date);
}

/** Seven days of recorded events, latest day first, each day in the order it went. */
export function WeekHistory({ week, entries, empty, onSelect, summary }: WeekHistoryProps) {
  const sorted = [...(entries ?? [])].sort((a, b) => a.at.localeCompare(b.at));
  const days = [...new Set(sorted.map((entry) => getDatePart(entry.at)))].reverse();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <Button variant="secondary" aria-label="7 jours précédents" onClick={week.goBack}>
          <IconChevronLeft size={18} aria-hidden />
        </Button>
        <p aria-live="polite" className="text-center font-extrabold">
          {week.isLatest ? '7 derniers jours' : `Du ${formatDayMonth(week.from)} au ${formatDayMonth(week.to)}`}
        </p>
        <Button variant="secondary" aria-label="7 jours suivants" disabled={week.isLatest} onClick={week.goForward}>
          <IconChevronRight size={18} aria-hidden />
        </Button>
      </div>
      {summary}
      {entries && entries.length === 0 && empty}
      {days.map((date) => (
        <section key={date} aria-label={formatDayTitle(date)}>
          <h2 className="mb-2.5 text-lg font-extrabold">{formatDayTitle(date)}</h2>
          <LogList
            entries={sorted
              .filter((entry) => getDatePart(entry.at) === date)
              .map((entry) => ({ ...entry, title: `${getTimePart(entry.at)} · ${entry.title}` }))}
            empty={null}
            onSelect={onSelect}
          />
        </section>
      ))}
    </div>
  );
}
