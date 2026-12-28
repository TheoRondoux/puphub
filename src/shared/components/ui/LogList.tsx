export interface LogEntry {
  id: number;
  title: string;
  detail: string;
}

/** History of recorded events (needs, walks, exercises). */
export function LogList({ entries }: { entries: LogEntry[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {entries.map((entry) => (
        <li key={entry.id} className="rounded-2xl bg-sand px-3.5 py-3">
          <div className="font-extrabold">{entry.title}</div>
          <div className="text-[13px]">{entry.detail}</div>
        </li>
      ))}
    </ul>
  );
}
