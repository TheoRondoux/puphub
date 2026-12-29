const pad = (value: number) => String(value).padStart(2, '0');

export const toIsoDate = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const toTime = (date: Date) => `${pad(date.getHours())}:${pad(date.getMinutes())}`;

export const toDateTime = (date: Date) => `${toIsoDate(date)}T${toTime(date)}`;

const parseIsoDate = (isoDate: string) => new Date(`${isoDate}T00:00:00`);

export const formatShortDate = (isoDate: string) =>
  parseIsoDate(isoDate).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });

export const formatDayMonth = (isoDate: string) =>
  parseIsoDate(isoDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });

export const formatDate = (isoDate: string) => parseIsoDate(isoDate).toLocaleDateString('fr-FR');

export const formatDayOfMonth = (isoDate: string) =>
  parseIsoDate(isoDate).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });

export function formatLongDate(isoDate: string) {
  const text = parseIsoDate(isoDate).toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function formatDuration(minutes: number) {
  if (minutes < 60) return `${minutes} min`;
  const rest = minutes % 60;
  return rest === 0 ? `${minutes / 60} h` : `${Math.floor(minutes / 60)} h ${pad(rest)}`;
}

/** `HH:mm:ss` or `HH:mm` to `HH:mm`. */
export const toShortTime = (time: string) => time.slice(0, 5);

export const getDatePart = (dateTime: string) => dateTime.slice(0, 10);

export const getTimePart = (dateTime: string) => dateTime.slice(11, 16);
