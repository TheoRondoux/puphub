import { IconPaw, IconPlus } from '@tabler/icons-react';
import { useState } from 'react';
import { useCommands } from '@/api/command/queries';
import { useExercises } from '@/api/exercise/queries';
import type { Exercise } from '@/api/exercise/types';
import { PageLayout } from '@/layouts/PageLayout';
import { Button } from '@/shared/components/ui/Button';
import { ChipPicker } from '@/shared/components/ui/ChipPicker';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { Loading, QueryError } from '@/shared/components/ui/Feedback';
import { ExerciseForm } from '@/shared/components/forms/ExerciseForm';
import { WeekHistory } from '@/shared/components/sections/WeekHistory';
import { Modal } from '@/shared/components/ui/Modal';
import { ALONE } from '@/shared/exercise';
import { formatDuration } from '@/shared/lib/format';
import { useWeek } from '@/shared/lib/useWeek';
import { useQuickActions } from '@/shared/quickActions/quickActionContext';

/** Filter showing every exercise. */
const ALL = 'Tous';

export function ObediencePage() {
  const { openAction } = useQuickActions();
  const week = useWeek();
  const { data, isError } = useExercises(week.from, week.to);
  const exercises = data ?? [];
  const { data: commands = [] } = useCommands();
  const [chosen, setFilter] = useState(ALL);
  const [edited, setEdited] = useState<Exercise | null>(null);

  // Also offers the archived commands found in the period, and keeps the chosen one from a period to the next.
  const names = new Set(commands.map((item) => item.name));
  exercises.forEach((exercise) => exercise.commandName && names.add(exercise.commandName));
  if (chosen !== ALL && chosen !== ALONE) names.add(chosen);
  const filters = [ALL, ...names, ALONE];
  const filter = chosen;

  const shown = exercises.filter((exercise) => {
    if (filter === ALL) return true;
    return filter === ALONE ? exercise.commandId === null : exercise.commandName === filter;
  });
  const successes = shown.filter((exercise) => exercise.success).length;
  const entries = data && shown.map((exercise) => ({
    id: exercise.id,
    at: exercise.occurredAt,
    title: `${exercise.commandName ?? `${ALONE} ${formatDuration(exercise.aloneMinutes ?? 0)}`} · ${exercise.success ? 'réussi' : 'raté'}`,
    detail: exercise.note ?? '',
  }));

  return (
    <PageLayout
      title="Exercices"
      subtitle="Les commandes et la solitude"
      width="narrow"
      action={
        <Button variant="accent" onClick={() => openAction('exercise', { command: filter === ALL ? undefined : filter })}>
          <IconPlus size={16} aria-hidden />
          Nouvel exercice
        </Button>
      }
    >
      <div className="flex flex-col gap-5">
        <ChipPicker label="Exercices affichés" options={filters} value={filter} onChange={setFilter} />
        {isError && <QueryError />}
        {!data && !isError && <Loading />}
        <WeekHistory week={week} entries={entries}
          summary={shown.length > 0 && <p className="text-center text-[13px]">Réussite : {successes} / {shown.length}</p>}
          onSelect={(id) => setEdited(exercises.find((exercise) => exercise.id === id) ?? null)}
          empty={<EmptyState Icon={IconPaw} title="Aucun exercice noté sur cette période" hint="Ajoutez-en un avec « Nouvel exercice »." />} />
      </div>
      {edited && (
        <Modal title="Modifier l'exercice" onClose={() => setEdited(null)}>
          {(close) => <ExerciseForm exercise={edited} onSaved={() => close()} />}
        </Modal>
      )}
    </PageLayout>
  );
}
