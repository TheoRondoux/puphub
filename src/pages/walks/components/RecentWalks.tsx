import { IconPlus } from '@tabler/icons-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { useDashboard } from '@/api/dashboard/queries';
import { useWalks } from '@/api/walk/queries';
import { PageHeader } from '@/layouts/PageLayout';
import { EditRecordDialog, type Edited } from '@/shared/components/sections/EditDialogs';
import { TrackingTabs } from '@/shared/components/sections/TrackingTabs';
import { Button } from '@/shared/components/ui/Button';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { Loading, QueryError, SubtitleBone } from '@/shared/components/ui/Feedback';
import { LogLine } from '@/shared/components/ui/LogLine';
import { describeWalk } from '@/shared/lib/entries';
import { formatDuration } from '@/shared/lib/format';
import { useHistoryRange } from '@/shared/lib/useHistoryRange';
import { useQuickActions } from '@/shared/quickActions/quickActionContext';
import { NextOuting } from '@/pages/walks/components/NextOuting';

export function RecentWalks() {
  const range = useHistoryRange();
  const { openAction } = useQuickActions();
  const { data: walks, isError } = useWalks(range.from, range.to);
  const { data: dashboard } = useDashboard();
  const [edited, setEdited] = useState<Edited>(null);
  const recent = [...(walks ?? [])].sort((a, b) => b.startedAt.localeCompare(a.startedAt)).slice(0, 2);

  return (
    <>
      <TrackingTabs />
      <PageHeader title="Les balades"
        subtitle={!dashboard ? <SubtitleBone /> : (dashboard.walks.thisWeek
          ? `${dashboard.walks.thisWeek} cette semaine, ${formatDuration(dashboard.walks.minutesThisWeek)} au total`
          : 'Aucune sortie cette semaine')} />
      {walks?.length !== 0 && (
        <Button className="w-full" onClick={() => openAction('walk')}>
          <IconPlus size={16} aria-hidden />
          Nouvelle balade
        </Button>
      )}
      <h2 className="heading">Récentes</h2>
      {isError ? <QueryError /> : !walks && <Loading />}
      {walks?.length === 0 && (
        <EmptyState hint="Pas encore de sortie. Lieu, durée et notes se rangeront ici.">
          <Button onClick={() => openAction('walk')}>Noter la première balade</Button>
        </EmptyState>
      )}
      <ul>
        {recent.map((walk) => (
          <LogLine key={walk.id} title={describeWalk(walk)} detail={walk.note ?? ''}
            editLabel={`Modifier la balade : ${describeWalk(walk)}`} onEdit={() => setEdited({ kind: 'walk', walk })} />
        ))}
      </ul>
      <Link to="/walks/history" className="link">Voir tout l'historique</Link>
      <NextOuting />
      <EditRecordDialog edited={edited} onClose={() => setEdited(null)} />
    </>
  );
}
