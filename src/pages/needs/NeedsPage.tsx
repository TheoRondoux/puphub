import { IconDroplet, IconPlus } from '@tabler/icons-react';
import { useState } from 'react';
import { useNeeds } from '@/api/need/queries';
import type { Need } from '@/api/need/types';
import { PageLayout } from '@/layouts/PageLayout';
import { Button } from '@/shared/components/ui/Button';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { Loading, QueryError } from '@/shared/components/ui/Feedback';
import { NeedForm } from '@/shared/components/forms/NeedForm';
import { LogList } from '@/shared/components/ui/LogList';
import { Modal } from '@/shared/components/ui/Modal';
import { getTimePart, toIsoDate } from '@/shared/lib/format';
import { usePuppy } from '@/shared/puppy/puppyContext';
import { useQuickActions } from '@/shared/quickActions/quickActionContext';

export function NeedsPage() {
  const { openAction } = useQuickActions();
  const puppy = usePuppy();
  const [edited, setEdited] = useState<Need | null>(null);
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
          <LogList entries={entries} onSelect={(id) => setEdited(needs.find((need) => need.id === id) ?? null)}
            empty={<EmptyState Icon={IconDroplet} title="Aucun besoin noté aujourd'hui" hint="Ajoutez le premier avec « Ajouter un besoin »." />} />
        )}
      </section>
      {edited && (
        <Modal title="Modifier le besoin" onClose={() => setEdited(null)}>
          {(close) => <NeedForm need={edited} onSaved={() => close()} />}
        </Modal>
      )}
    </PageLayout>
  );
}
