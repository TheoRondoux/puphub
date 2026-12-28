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
import { LogList } from '@/shared/components/ui/LogList';
import { Modal } from '@/shared/components/ui/Modal';
import { ALONE } from '@/shared/exercise';
import { formatDuration, toIsoDate } from '@/shared/lib/format';
import { useQuickActions } from '@/shared/quickActions/quickActionContext';

/** Filter showing every exercise. */
const ALL = 'Tous';

export function ObediencePage() {
  const today = toIsoDate(new Date());
  const { openAction } = useQuickActions();
  const { data, isError } = useExercises(today);
  const exercises = data ?? [];
  const { data: commands = [] } = useCommands();
  const [chosen, setFilter] = useState(ALL);
  const [edited, setEdited] = useState<Exercise | null>(null);

  // Back to everything when the chosen command is not tracked (any more).
  const filters = [ALL, ...commands.map((item) => item.name), ALONE];
  const filter = filters.includes(chosen) ? chosen : ALL;

  const shown = exercises.filter((exercise) => {
    if (filter === ALL) return true;
    return filter === ALONE ? exercise.commandId === null : exercise.commandName === filter;
  });
  const successes = shown.filter((exercise) => exercise.success).length;
  const entries = shown.map((exercise) => {
    const name = exercise.commandName ?? `${ALONE} ${formatDuration(exercise.aloneMinutes ?? 0)}`;
    return {
      id: exercise.id,
      title: `${name} · ${exercise.success ? 'réussi' : 'raté'}`,
      detail: exercise.note ?? '',
    };
  });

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
        <section aria-label="Aujourd'hui">
          <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-lg font-extrabold">Aujourd'hui</h2>
            {entries.length > 0 && (
              <span className="text-[13px]">Réussite : {successes} / {entries.length}</span>
            )}
          </div>
          {isError && <QueryError />}
          {!data && !isError && <Loading />}
          {data && (
            <LogList entries={entries} onSelect={(id) => setEdited(exercises.find((exercise) => exercise.id === id) ?? null)}
              empty={<EmptyState Icon={IconPaw} title="Aucun exercice noté aujourd'hui" hint="Ajoutez-en un avec « Nouvel exercice »." />} />
          )}
        </section>
      </div>
      {edited && (
        <Modal title="Modifier l'exercice" onClose={() => setEdited(null)}>
          {(close) => <ExerciseForm exercise={edited} onSaved={() => close()} />}
        </Modal>
      )}
    </PageLayout>
  );
}
