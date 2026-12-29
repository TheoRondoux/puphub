import { useState } from 'react';
import { useNeeds } from '@/api/need/queries';
import { HistoryView, type HistoryEntry } from '@/pages/history/HistoryView';
import { EditRecordDialog, type Edited } from '@/shared/components/sections/EditDialogs';
import { Button } from '@/shared/components/ui/Button';
import { Loading, QueryError } from '@/shared/components/ui/Feedback';
import { describeNeed } from '@/shared/lib/entries';
import { useHistoryRange } from '@/shared/lib/useHistoryRange';
import { useQuickActions } from '@/shared/quickActions/quickActionContext';

const ACCIDENTS = 'Accidents';
const accidents = (entries: HistoryEntry[]) => entries.filter((entry) => entry.tags.includes(ACCIDENTS)).length;

export function NeedsHistory() {
  const range = useHistoryRange();
  const { data: needs, isError } = useNeeds(range.from, range.to);
  const [edited, setEdited] = useState<Edited>(null);
  const { openAction } = useQuickActions();

  return (
    <>
      <HistoryView
        title="Tous les besoins"
        back={{ to: '/needs', label: 'Besoins' }}
        entries={needs?.map((need) => ({
          id: need.id,
          at: need.occurredAt,
          title: describeNeed(need),
          detail: need.note ?? '',
          tags: [need.type === 'PEE' ? 'Pipi' : 'Caca', ...(need.outdoor ? [] : [ACCIDENTS])],
        }))}
        filters={['Pipi', 'Caca', ACCIDENTS]}
        summarize={(day) => `${day.length - accidents(day)} sur ${day.length} dehors`}
        mark={(day) => (accidents(day) > 0 ? '×' : '')}
        figures={(month) => [
          { value: accidents(month), text: 'accidents ce mois-ci' },
          { value: month.length - accidents(month), text: 'besoins dehors ce mois-ci' },
        ]}
        onSelect={(id) => {
          const need = needs?.find((item) => item.id === id);
          if (need) setEdited({ kind: 'need', need });
        }}
        emptyHint="Rien de noté pour le moment. Le premier pipi dehors mérite bien sa ligne."
        emptyAction={<Button onClick={() => openAction('need')}>Noter le premier besoin</Button>}
        status={isError ? <QueryError /> : !needs && <Loading heading />}
      />
      <EditRecordDialog edited={edited} onClose={() => setEdited(null)} />
    </>
  );
}
