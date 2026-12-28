import { IconDroplet, IconPlus } from '@tabler/icons-react';
import { useState } from 'react';
import { useNeeds } from '@/api/need/queries';
import type { Need } from '@/api/need/types';
import { PageLayout } from '@/layouts/PageLayout';
import { Button } from '@/shared/components/ui/Button';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { Loading, QueryError } from '@/shared/components/ui/Feedback';
import { NeedForm } from '@/shared/components/forms/NeedForm';
import { WeekHistory } from '@/shared/components/sections/WeekHistory';
import { Modal } from '@/shared/components/ui/Modal';
import { useWeek } from '@/shared/lib/useWeek';
import { usePuppy } from '@/shared/puppy/puppyContext';
import { useQuickActions } from '@/shared/quickActions/quickActionContext';

export function NeedsPage() {
  const { openAction } = useQuickActions();
  const puppy = usePuppy();
  const [edited, setEdited] = useState<Need | null>(null);
  const week = useWeek();
  const { data: needs, isError } = useNeeds(week.from, week.to);
  const entries = needs?.map((need) => ({
    id: need.id,
    at: need.occurredAt,
    title: [need.type === 'PEE' ? 'Pipi' : 'Caca', need.location].filter(Boolean).join(' · '),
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
      {isError && <QueryError />}
      {!needs && !isError && <Loading />}
      <WeekHistory week={week} entries={entries} onSelect={(id) => setEdited(needs?.find((need) => need.id === id) ?? null)}
        empty={<EmptyState Icon={IconDroplet} title="Aucun besoin noté sur cette période" hint="Notez-en un avec « Ajouter un besoin »." />} />
      {edited && (
        <Modal title="Modifier le besoin" onClose={() => setEdited(null)}>
          {(close) => <NeedForm need={edited} onSaved={() => close()} />}
        </Modal>
      )}
    </PageLayout>
  );
}
