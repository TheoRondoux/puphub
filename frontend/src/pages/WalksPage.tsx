import { usePuppy, useWalks } from '../api/queries';
import { PageHeader, QueryError } from '../components/ui';
import { WalkForm } from '../forms/WalkForm';
import { formatDate, formatDuration } from '../lib/format';

export function WalksPage() {
  const { data: puppy } = usePuppy();
  const { data: walks = [], isError } = useWalks();

  return (
    <>
      <PageHeader title="Nouvelle balade" subtitle={puppy && `${puppy.name} · sortie en cours`} />
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <div className="card p-4">
          <WalkForm />
        </div>
        <section aria-label="Balades récentes">
          <h2 className="mb-2.5 text-lg font-extrabold">Balades récentes</h2>
          {isError && <QueryError />}
          <ul className="flex flex-col gap-2">
            {walks.slice(0, 5).map((walk) => (
              <li key={walk.id} className="rounded-2xl bg-sand px-3.5 py-3">
                <div className="font-extrabold">{walk.place} · {formatDuration(walk.durationMinutes)}</div>
                <div className="text-[13px]">{formatDate(walk.date)}{walk.note && ` · ${walk.note}`}</div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
