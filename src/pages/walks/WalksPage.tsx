import { IconPlus, IconWalk } from '@tabler/icons-react';
import { useState } from 'react';
import { useWalks } from '@/api/walk/queries';
import type { Walk } from '@/api/walk/types';
import { PageLayout } from '@/layouts/PageLayout';
import { Button } from '@/shared/components/ui/Button';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { Loading, QueryError } from '@/shared/components/ui/Feedback';
import { WalkForm } from '@/shared/components/forms/WalkForm';
import { WeekHistory } from '@/shared/components/sections/WeekHistory';
import { Modal } from '@/shared/components/ui/Modal';
import { formatDuration } from '@/shared/lib/format';
import { useWeek } from '@/shared/lib/useWeek';
import { usePuppy } from '@/shared/puppy/puppyContext';
import { useQuickActions } from '@/shared/quickActions/quickActionContext';

export function WalksPage() {
  const { openAction } = useQuickActions();
  const puppy = usePuppy();
  const [edited, setEdited] = useState<Walk | null>(null);
  const week = useWeek();
  const { data: walks, isError } = useWalks(week.from, week.to);
  const entries = walks?.map((walk) => ({
    id: walk.id,
    at: walk.startedAt,
    title: [walk.location, formatDuration(walk.durationMinutes)].filter(Boolean).join(' · '),
    detail: walk.note ?? '',
  }));

  return (
    <PageLayout
      title="Balades"
      subtitle={`${puppy.name} · ses sorties`}
      width="narrow"
      action={
        <Button variant="accent" onClick={() => openAction('walk')}>
          <IconPlus size={16} aria-hidden />
          Nouvelle balade
        </Button>
      }
    >
      {isError && <QueryError />}
      {!walks && !isError && <Loading />}
      <WeekHistory week={week} entries={entries} onSelect={(id) => setEdited(walks?.find((walk) => walk.id === id) ?? null)}
        empty={<EmptyState Icon={IconWalk} title="Aucune balade sur cette période" hint="Ajoutez-en une avec « Nouvelle balade »." />} />
      {edited && (
        <Modal title="Modifier la balade" onClose={() => setEdited(null)}>
          {(close) => <WalkForm walk={edited} onSaved={() => close()} />}
        </Modal>
      )}
    </PageLayout>
  );
}
