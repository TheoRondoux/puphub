import { IconPlus } from '@tabler/icons-react';
import { useState } from 'react';
import { useCommands } from '@/api/command/queries';
import { useExercises } from '@/api/exercise/queries';
import { PageLayout } from '@/layouts/PageLayout';
import { SplitLayout } from '@/layouts/SplitLayout';
import { Button } from '@/shared/components/ui/Button';
import { Card } from '@/shared/components/ui/Card';
import { ChipPicker } from '@/shared/components/ui/ChipPicker';
import { QueryError } from '@/shared/components/ui/Feedback';
import { LogList } from '@/shared/components/ui/LogList';
import { toIsoDate } from '@/shared/lib/format';
import { useQuickActions } from '@/shared/quickActions/quickActionContext';

export function ObediencePage() {
  const today = toIsoDate(new Date());
  const { openAction } = useQuickActions();
  const { data: exercises = [], isError } = useExercises(today);
  const { data: commands = [] } = useCommands();
  const [command, setCommand] = useState('Assis');

  const attempts = exercises.filter((exercise) => exercise.commandName === command);
  const successes = attempts.filter((exercise) => exercise.success).length;
  // Time spent alone is not obedience: only the sessions on a command are listed.
  const entries = exercises
    .filter((exercise) => exercise.commandId !== null)
    .map((exercise) => ({
      id: exercise.id,
      title: `${exercise.commandName} · ${exercise.success ? 'réussi' : 'raté'}`,
      detail: exercise.note ?? '',
    }));

  return (
    <PageLayout
      title="Exercices"
      subtitle="Les commandes en apprentissage"
      action={
        <Button variant="accent" onClick={() => openAction('exercise', { command, commandsOnly: true })}>
          <IconPlus size={16} aria-hidden />
          Nouvel exercice
        </Button>
      }
    >
      <SplitLayout
        main={
          <Card>
            <ChipPicker label="Commande suivie" options={commands.map((item) => item.name)} value={command} onChange={setCommand} />
            <p className="flex items-baseline justify-between">
              <span className="font-extrabold">{command}</span>
              <span className="text-[13px]">Réussite du jour : {successes} / {attempts.length}</span>
            </p>
          </Card>
        }
        aside={
          <section aria-label="Ce jour">
            <h2 className="mb-2.5 text-lg font-extrabold">Ce jour</h2>
            {isError && <QueryError />}
            <LogList entries={entries} />
          </section>
        }
      />
    </PageLayout>
  );
}
