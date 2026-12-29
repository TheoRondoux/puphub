import { useState } from 'react';
import { useExercises } from '@/api/exercise/queries';
import { HistoryView, type HistoryEntry } from '@/pages/history/HistoryView';
import { EditRecordDialog, type Edited } from '@/shared/components/sections/EditDialogs';
import { Button } from '@/shared/components/ui/Button';
import { Loading, QueryError } from '@/shared/components/ui/Feedback';
import { ALONE } from '@/shared/exercise';
import { describeExercise } from '@/shared/lib/entries';
import { useHistoryRange } from '@/shared/lib/useHistoryRange';
import { useQuickActions } from '@/shared/quickActions/quickActionContext';

const SUCCESS = 'success';
const successes = (entries: HistoryEntry[]) => entries.filter((entry) => entry.tags.includes(SUCCESS)).length;

export function ExercisesHistory() {
  const range = useHistoryRange();
  const { data: exercises, isError } = useExercises(range.from, range.to);
  const [edited, setEdited] = useState<Edited>(null);
  const { openAction } = useQuickActions();
  const names = [...new Set((exercises ?? []).map((exercise) => exercise.commandName ?? ALONE))];

  return (
    <>
      <HistoryView
        title="Tous les exercices"
        back={{ to: '/obedience', label: 'Dressage' }}
        entries={exercises?.map((exercise) => ({
          id: exercise.id,
          at: exercise.occurredAt,
          title: describeExercise(exercise),
          detail: exercise.note ?? '',
          tags: [exercise.commandName ?? ALONE, ...(exercise.success ? [SUCCESS] : [])],
        }))}
        filters={names}
        summarize={(day) => `${successes(day)} sur ${day.length} réussis`}
        mark={(day) => (day.length > 0 ? `${successes(day)}/${day.length}` : '')}
        figures={(month) => [
          { value: month.length, text: 'exercices ce mois-ci' },
          { value: successes(month), text: 'réussis ce mois-ci' },
        ]}
        onSelect={(id) => {
          const exercise = exercises?.find((item) => item.id === id);
          if (exercise) setEdited({ kind: 'exercise', exercise });
        }}
        emptyHint="Aucun exercice noté. Le premier « assis » mérite bien sa ligne."
        emptyAction={<Button onClick={() => openAction('exercise')}>Noter le premier exercice</Button>}
        status={isError ? <QueryError /> : !exercises && <Loading heading />}
      />
      <EditRecordDialog edited={edited} onClose={() => setEdited(null)} />
    </>
  );
}
