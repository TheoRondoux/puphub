import { IconPlus } from '@tabler/icons-react';
import { useState } from 'react';
import { useCommands, useDashboard, useExercises } from '@/api/queries';
import { PageLayout } from '@/layouts/PageLayout';
import { SplitLayout } from '@/layouts/SplitLayout';
import { Button } from '@/shared/components/ui/Button';
import { Card } from '@/shared/components/ui/Card';
import { ChipPicker } from '@/shared/components/ui/ChipPicker';
import { QueryError } from '@/shared/components/ui/Feedback';
import { LogList } from '@/shared/components/ui/LogList';
import { ProgressBar } from '@/shared/components/ui/ProgressBar';
import { formatDuration, toIsoDate } from '@/shared/lib/format';
import { useQuickActions } from '@/shared/quickActions/quickActionContext';

export function ObediencePage() {
  const today = toIsoDate(new Date());
  const { openAction } = useQuickActions();
  const { data: exercises = [], isError } = useExercises(today);
  const { data: dashboard } = useDashboard();
  const { data: commands = [] } = useCommands();
  const [command, setCommand] = useState('Assis');

  const attempts = exercises.filter((exercise) => exercise.commandName === command);
  const successes = attempts.filter((exercise) => exercise.success).length;
  const entries = exercises.map((exercise) => {
    const duration = exercise.aloneMinutes === null ? '' : ` ${formatDuration(exercise.aloneMinutes)}`;
    return {
      id: exercise.id,
      title: `${exercise.commandName ?? 'Seul'}${duration} · ${exercise.success ? 'réussi' : 'raté'}`,
      detail: exercise.note ?? '',
    };
  });

  return (
    <PageLayout
      title="Obéissance"
      subtitle="Exercice d'apprentissage"
      action={
        <Button variant="accent" onClick={() => openAction('exercise', command)}>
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
            {dashboard?.solitude.nextMinutes && (
              <div>
                <p className="mb-2 text-[13px] font-bold">Durée seul</p>
                <ProgressBar label="Durée seul" value={((dashboard.solitude.reachedMinutes ?? 0) / dashboard.solitude.nextMinutes) * 100} />
                <p className="mt-1.5 text-[13px] font-semibold">
                  {formatDuration((dashboard.solitude.reachedMinutes ?? 0))} / {formatDuration(dashboard.solitude.nextMinutes)} · palier suivant
                </p>
              </div>
            )}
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
