import { IconPlus } from '@tabler/icons-react';
import { usePuppy, useWalks } from '@/api/queries';
import { PageLayout } from '@/layouts/PageLayout';
import { Button } from '@/shared/components/ui/Button';
import { QueryError } from '@/shared/components/ui/Feedback';
import { LogList } from '@/shared/components/ui/LogList';
import { formatDate, formatDuration } from '@/shared/lib/format';
import { useQuickActions } from '@/shared/quickActions/quickActionContext';

export function WalksPage() {
  const { openAction } = useQuickActions();
  const { data: puppy } = usePuppy();
  const { data: walks = [], isError } = useWalks();
  const entries = walks.slice(0, 5).map((walk) => ({
    id: walk.id,
    title: `${walk.place} · ${formatDuration(walk.durationMinutes)}`,
    detail: [formatDate(walk.date), walk.note].filter(Boolean).join(' · '),
  }));

  return (
    <PageLayout
      title="Balades"
      subtitle={puppy && `${puppy.name} · ses sorties`}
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
        <LogList entries={entries} />
      </section>
    </PageLayout>
  );
}
