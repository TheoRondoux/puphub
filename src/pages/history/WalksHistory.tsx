import { useState } from 'react';
import { useWalks } from '@/api/walk/queries';
import type { Walk } from '@/api/walk/types';
import { HistoryView } from '@/pages/history/HistoryView';
import { EditRecordDialog, type Edited } from '@/shared/components/sections/EditDialogs';
import { Button } from '@/shared/components/ui/Button';
import { Loading, QueryError } from '@/shared/components/ui/Feedback';
import { describeWalk } from '@/shared/lib/entries';
import { formatDuration } from '@/shared/lib/format';
import { useHistoryRange } from '@/shared/lib/useHistoryRange';
import { useQuickActions } from '@/shared/quickActions/quickActionContext';

/** Places offered as filters: the most visited ones. */
function topPlaces(walks: Walk[]) {
  const counts = new Map<string, number>();
  walks.forEach(({ location }) => location && counts.set(location, (counts.get(location) ?? 0) + 1));
  return [...counts].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([place]) => place);
}

export function WalksHistory() {
  const range = useHistoryRange();
  const { data: walks, isError } = useWalks(range.from, range.to);
  const [edited, setEdited] = useState<Edited>(null);
  const { openAction } = useQuickActions();
  const minutes = (ids: { id: number }[]) =>
    ids.reduce((sum, { id }) => sum + (walks?.find((walk) => walk.id === id)?.durationMinutes ?? 0), 0);

  return (
    <>
      <HistoryView
        title="Toutes les balades"
        back={{ to: '/walks', label: 'Balades' }}
        entries={walks?.map((walk) => ({
          id: walk.id,
          at: walk.startedAt,
          title: describeWalk(walk),
          detail: walk.note ?? '',
          tags: walk.location ? [walk.location] : [],
        }))}
        filters={topPlaces(walks ?? [])}
        summarize={(day) => formatDuration(minutes(day))}
        mark={(day) => (day.length > 0 ? `${minutes(day)}'` : '')}
        figures={(month) => [
          { value: month.length, text: 'balades ce mois-ci' },
          { value: formatDuration(minutes(month)), text: 'dehors ce mois-ci' },
        ]}
        onSelect={(id) => {
          const walk = walks?.find((item) => item.id === id);
          if (walk) setEdited({ kind: 'walk', walk });
        }}
        emptyHint="Pas encore de sortie. Lieu, durée et notes se rangeront ici."
        emptyAction={<Button onClick={() => openAction('walk')}>Noter la première balade</Button>}
        status={isError ? <QueryError /> : !walks && <Loading heading />}
      />
      <EditRecordDialog edited={edited} onClose={() => setEdited(null)} />
    </>
  );
}
