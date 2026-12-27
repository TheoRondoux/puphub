const pad = (value: number) => String(value).padStart(2, '0');

export const toIsoDate = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const toTime = (date: Date) => `${pad(date.getHours())}:${pad(date.getMinutes())}`;

const parseIsoDate = (isoDate: string) => new Date(`${isoDate}T00:00:00`);

export const formatShortDate = (isoDate: string) =>
  parseIsoDate(isoDate).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });

export const formatDate = (isoDate: string) => parseIsoDate(isoDate).toLocaleDateString('fr-FR');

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

/** Calendar difference between two dates, as whole months plus remaining days. */
export function getAge(birthDate: string, today: string) {
  const birth = parseIsoDate(birthDate);
  const now = parseIsoDate(today);
  let months = (now.getFullYear() - birth.getFullYear()) * 12 + now.getMonth() - birth.getMonth();
  if (now.getDate() < birth.getDate()) months -= 1;
  // Clamp to the last day of the month (e.g. born on the 31st, anniversary in February).
  const year = birth.getFullYear();
  const month = birth.getMonth() + months;
  const day = Math.min(birth.getDate(), new Date(year, month + 1, 0).getDate());
  const days = Math.round((now.getTime() - new Date(year, month, day).getTime()) / 86_400_000);
  return { months, days };
}
