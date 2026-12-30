import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import { formatLongDate, getDatePart, toIsoDate } from '@/shared/lib/format';
import { useHistoryRange } from '@/shared/lib/useHistoryRange';
import type { HistoryEntry } from '@/pages/history/HistoryView';

interface CalendarProps {
  entries: HistoryEntry[];
  month: Date;
  selected: string;
  /** Written under the number of a day. */
  mark: (entries: HistoryEntry[]) => string;
  onMonth: (month: Date) => void;
  onDay: (date: string) => void;
}

const pad = (value: number) => String(value).padStart(2, '0');

export function Calendar({ entries, month, selected, mark, onMonth, onDay }: CalendarProps) {
  const year = month.getFullYear();
  const index = month.getMonth();
  // Nothing to show before the birth of the puppy, nor after today.
  const { from: firstDay, to: today } = useHistoryRange();
  const days = new Date(year, index + 1, 0).getDate();
  // Weeks start on Monday.
  const offset = (month.getDay() + 6) % 7;
  const name = month.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });

  return (
    <section aria-label="Calendrier">
      <div className="month">
        <button type="button" aria-label="Mois précédent" className="icon-button disabled:opacity-30"
          disabled={toIsoDate(new Date(year, index, 0)) < firstDay} onClick={() => onMonth(new Date(year, index - 1, 1))}>
          <IconChevronLeft aria-hidden />
        </button>
        <span aria-live="polite" className="capitalize">{name}</span>
        <button type="button" aria-label="Mois suivant" className="icon-button disabled:opacity-30"
          disabled={toIsoDate(new Date(year, index + 1, 1)) > today} onClick={() => onMonth(new Date(year, index + 1, 1))}>
          <IconChevronRight aria-hidden />
        </button>
      </div>
      <div className="calendar">
        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((day, position) => (
          <span key={position} aria-hidden>{day}</span>
        ))}
        {Array.from({ length: offset }, (_, position) => (
          <i key={position} />
        ))}
        {Array.from({ length: days }, (_, position) => {
          const date = `${year}-${pad(index + 1)}-${pad(position + 1)}`;
          return (
            <button key={date} type="button" aria-label={formatLongDate(date)} aria-pressed={date === selected}
              disabled={date < firstDay || date > today} onClick={() => onDay(date)}>
              {position + 1}
              <small>{mark(entries.filter((entry) => getDatePart(entry.at) === date))}</small>
            </button>
          );
        })}
      </div>
    </section>
  );
}
