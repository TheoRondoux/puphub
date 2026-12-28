import { IconPlus, IconWalk } from '@tabler/icons-react';
import { useState } from 'react';
import { useWalks } from '@/api/walk/queries';
import type { Walk } from '@/api/walk/types';
import { PageLayout } from '@/layouts/PageLayout';
import { Button } from '@/shared/components/ui/Button';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { Loading, QueryError } from '@/shared/components/ui/Feedback';
import { WalkForm } from '@/shared/components/forms/WalkForm';
import { LogList } from '@/shared/components/ui/LogList';
import { Modal } from '@/shared/components/ui/Modal';
import { formatDate, formatDuration, getDatePart } from '@/shared/lib/format';
import { usePuppy } from '@/shared/puppy/puppyContext';
import { useQuickActions } from '@/shared/quickActions/quickActionContext';

export function WalksPage() {
  const { openAction } = useQuickActions();
  const puppy = usePuppy();
  const [edited, setEdited] = useState<Walk | null>(null);
  const { data: walks, isError } = useWalks();
  const entries = (walks ?? []).slice(0, 5).map((walk) => ({
    id: walk.id,
    title: [walk.location, formatDuration(walk.durationMinutes)].filter(Boolean).join(' · '),
    detail: [formatDate(getDatePart(walk.startedAt)), walk.note].filter(Boolean).join(' · '),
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
      <section aria-label="Balades récentes">
        <h2 className="mb-2.5 text-lg font-extrabold">Balades récentes</h2>
        {isError && <QueryError />}
        {!walks && !isError && <Loading />}
        {walks && (
          <LogList entries={entries} onSelect={(id) => setEdited(walks.find((walk) => walk.id === id) ?? null)}
            empty={<EmptyState Icon={IconWalk} title="Aucune balade enregistrée" hint="Ajoutez la première avec « Nouvelle balade »." />} />
        )}
      </section>
      {edited && (
        <Modal title="Modifier la balade" onClose={() => setEdited(null)}>
          {(close) => <WalkForm walk={edited} onSaved={() => close()} />}
        </Modal>
      )}
    </PageLayout>
  );
}
