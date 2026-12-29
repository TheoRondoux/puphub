import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import { useState, type ReactNode } from 'react';
import { PageHeader, PageLayout } from '@/layouts/PageLayout';
import { SplitLayout } from '@/layouts/SplitLayout';
import { Button } from '@/shared/components/ui/Button';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { LogLine } from '@/shared/components/ui/LogLine';
import { formatDayOfMonth, formatLongDate, getDatePart, getTimePart, toIsoDate } from '@/shared/lib/format';
import { useIsDesktop } from '@/shared/lib/useMediaQuery';
import { usePuppy } from '@/shared/puppy/puppyContext';

export interface HistoryEntry {
  id: number;
  /** When it happened, as sent by the back end. */
  at: string;
  title: string;
  detail: string;
  /** Filters it belongs to. */
  tags: string[];
}

interface HistoryViewProps {
  title: string;
  back: { to: string; label: string };
  /** Undefined until they are received. */
  entries: HistoryEntry[] | undefined;
  filters: string[];
  /** Written next to the title of a day, and under its number in the calendar. */
  summarize: (entries: HistoryEntry[]) => string;
  mark: (entries: HistoryEntry[]) => string;
  /** Figures about a month of entries. */
  figures: (entries: HistoryEntry[]) => { value: string | number; text: string }[];
  onSelect: (id: number) => void;
  /** Shown while nothing at all is recorded. */
  emptyHint: string;
  emptyAction: ReactNode;
  /** Loading or error message, shown above the days. */
  status?: ReactNode;
}

const ALL = 'Tout';
const DAYS_SHOWN = 4;
const pad = (value: number) => String(value).padStart(2, '0');

function formatDayTitle(date: string) {
  const now = new Date();
  if (date === toIsoDate(now)) return "Aujourd'hui";
  if (date === toIsoDate(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1))) return 'Hier';
  return formatLongDate(date);
}

interface CalendarProps {
  entries: HistoryEntry[];
  month: Date;
  selected: string;
  mark: HistoryViewProps['mark'];
  onMonth: (month: Date) => void;
  onDay: (date: string) => void;
}

function Calendar({ entries, month, selected, mark, onMonth, onDay }: CalendarProps) {
  const year = month.getFullYear();
  const index = month.getMonth();
  const today = toIsoDate(new Date());
  const days = new Date(year, index + 1, 0).getDate();
  // Weeks start on Monday.
  const offset = (month.getDay() + 6) % 7;
  const name = month.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });

  return (
    <section aria-label="Calendrier">
      <div className="month">
        <button type="button" aria-label="Mois précédent" className="icon-button" onClick={() => onMonth(new Date(year, index - 1, 1))}>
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
              disabled={date > today} onClick={() => onDay(date)}>
              {position + 1}
              <small>{mark(entries.filter((entry) => getDatePart(entry.at) === date))}</small>
            </button>
          );
        })}
      </div>
    </section>
  );
}

/** Everything recorded of one kind, day after day, with a calendar to jump back. */
export function HistoryView({ title, back, entries, filters, summarize, mark, figures, onSelect, status, emptyHint, emptyAction }: HistoryViewProps) {
  const puppy = usePuppy();
  const isDesktop = useIsDesktop();
  const now = new Date();
  const [filter, setFilter] = useState(ALL);
  const [from, setFrom] = useState(toIsoDate(now));
  const [month, setMonth] = useState(new Date(now.getFullYear(), now.getMonth(), 1));
  const [count, setCount] = useState(DAYS_SHOWN);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const all = [...(entries ?? [])].sort((a, b) => b.at.localeCompare(a.at));
  const shown = all.filter((entry) => getDatePart(entry.at) <= from && (filter === ALL || entry.tags.includes(filter)));
  const days = [...new Set(shown.map((entry) => getDatePart(entry.at)))];
  const monthKey = toIsoDate(month).slice(0, 7);

  const chooseDay = (date: string) => {
    setFrom(date);
    setCount(DAYS_SHOWN);
  };

  const header = {
    title,
    subtitle: puppy.arrivalDate
      ? `Depuis le ${formatDayOfMonth(puppy.arrivalDate)}`
      : `Le suivi de ${puppy.name}`,
  };

  const list = (
    <>
      <div role="group" aria-label="Filtres" className="chips my-4">
        {[ALL, ...filters].map((option) => (
          <button key={option} type="button" className="chip" aria-pressed={option === filter}
            onClick={() => {
              setFilter(option);
              setCount(DAYS_SHOWN);
            }}>
            {option}
          </button>
        ))}
      </div>
      {status}
      {entries && days.length === 0 && (
        entries.length === 0 ? (
          <EmptyState hint={emptyHint}>{emptyAction}</EmptyState>
        ) : (
          <EmptyState title="Rien sur cette page" hint="Rien de noté jusqu'à ce jour. Essaie un autre filtre ou une autre date." />
        )
      )}
      {days.slice(0, count).map((date) => (
        <section key={date} aria-label={formatDayTitle(date)}>
          <h2 className="heading day-title">
            <span>{formatDayTitle(date)}</span>
            <small>{summarize(all.filter((entry) => getDatePart(entry.at) === date))}</small>
          </h2>
          <ul>
            {shown
              .filter((entry) => getDatePart(entry.at) === date)
              .map((entry) => (
                <LogLine key={entry.id} time={getTimePart(entry.at)} title={entry.title} detail={entry.detail}
                  editLabel={`Modifier : ${entry.title}, ${formatDayTitle(date)} à ${getTimePart(entry.at)}`}
                  onEdit={() => onSelect(entry.id)} />
              ))}
          </ul>
        </section>
      ))}
      {days.length > count && (
        <Button variant="outline" className="mt-6 w-full" onClick={() => setCount(count + DAYS_SHOWN)}>
          Voir les jours précédents
        </Button>
      )}
    </>
  );

  const calendar = <Calendar entries={all} month={month} selected={from} mark={mark} onMonth={setMonth} onDay={chooseDay} />;

  if (!isDesktop) {
    return (
      <PageLayout {...header} back={back}>
        <button type="button" className="link" aria-expanded={isCalendarOpen} onClick={() => setIsCalendarOpen(!isCalendarOpen)}>
          {isCalendarOpen ? 'Masquer le calendrier' : 'Afficher le calendrier'}
        </button>
        {isCalendarOpen && calendar}
        {list}
      </PageLayout>
    );
  }

  const inMonth = all.filter((entry) => entry.at.startsWith(monthKey));
  return (
    <SplitLayout
      left={
        <>
          <PageHeader {...header} />
          {list}
        </>
      }
      right={
        <>
          {calendar}
          <h2 className="heading">En chiffres</h2>
          {figures(inMonth).map(({ value, text }) => (
            <div key={text} className="line">
              <span className={`figure ${inMonth.length ? '' : 'blank'}`}>{inMonth.length ? value : '–'}</span>
              <span className="flex-1">{text}</span>
            </div>
          ))}
        </>
      }
    />
  );
}
