import { IconDroplet, IconPlus } from '@tabler/icons-react';
import { useNeeds } from '@/api/need/queries';
import { PageLayout } from '@/layouts/PageLayout';
import { Button } from '@/shared/components/ui/Button';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { Loading, QueryError } from '@/shared/components/ui/Feedback';
import { LogList } from '@/shared/components/ui/LogList';
import { getTimePart, toIsoDate } from '@/shared/lib/format';
import { usePuppy } from '@/shared/puppy/puppyContext';
import { useQuickActions } from '@/shared/quickActions/quickActionContext';

export function NeedsPage() {
  const { openAction } = useQuickActions();
  const puppy = usePuppy();
  const { data: needs, isError } = useNeeds(toIsoDate(new Date()));
  // Received newest first, listed in the order of the day.
  const entries = [...(needs ?? [])].reverse().map((need) => ({
    id: need.id,
    title: [getTimePart(need.occurredAt), need.type === 'PEE' ? 'Pipi' : 'Caca', need.location]
      .filter(Boolean)
      .join(' · '),
    detail: [need.outdoor ? null : 'Accident', need.note].filter(Boolean).join(' · '),
  }));

  return (
    <PageLayout
      title="Suivi des besoins"
      subtitle={`${puppy.name} · ses besoins`}
      width="narrow"
      action={
        <Button variant="accent" onClick={() => openAction('need')}>
          <IconPlus size={16} aria-hidden />
          Ajouter un besoin
        </Button>
      }
    >
      <section aria-label="Aujourd'hui">
        <h2 className="mb-2.5 text-lg font-extrabold">Aujourd'hui</h2>
        {isError && <QueryError />}
        {!needs && !isError && <Loading />}
        {needs && (
          <LogList entries={entries}
            empty={<EmptyState Icon={IconDroplet} title="Aucun besoin noté aujourd'hui" hint="Ajoutez le premier avec « Ajouter un besoin »." />} />
        )}
      </section>
    </PageLayout>
  );
}
