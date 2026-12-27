import { useNeeds, usePuppy } from '../api/queries';
import { PageHeader, QueryError } from '../components/ui';
import { NeedForm } from '../forms/NeedForm';
import { toIsoDate } from '../lib/format';

export function NeedsPage() {
  const { data: puppy } = usePuppy();
  const { data: needs = [], isError } = useNeeds(toIsoDate(new Date()));

  return (
    <>
      <PageHeader title="Suivi des besoins" subtitle={puppy && `${puppy.name} · ajouter un besoin`} />
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <div className="card p-4">
          <NeedForm />
        </div>
        <section aria-label="Ce jour">
          <h2 className="mb-2.5 text-lg font-extrabold">Ce jour</h2>
          {isError && <QueryError />}
          <ul className="flex flex-col gap-2">
            {needs.map((need) => (
              <li key={need.id} className="rounded-2xl bg-sand px-3.5 py-3">
                <div className="font-extrabold">{need.time} · {need.type === 'PEE' ? 'Pipi' : 'Caca'} · {need.place}</div>
                <div className="text-[13px]">{need.note}</div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
