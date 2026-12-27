import { useState } from 'react';
import { useDashboard, useExercises } from '@/api/queries';
import { PageLayout } from '@/layouts/PageLayout';
import { SplitLayout } from '@/layouts/SplitLayout';
import { ExerciseForm } from '@/shared/components/forms/ExerciseForm';
import { Card } from '@/shared/components/ui/Card';
import { QueryError } from '@/shared/components/ui/Feedback';
import { LogList } from '@/shared/components/ui/LogList';
import { ProgressBar } from '@/shared/components/ui/ProgressBar';
import { formatDuration, toIsoDate } from '@/shared/lib/format';
import { useQuickActions } from '@/shared/quickActions/quickActionContext';

export function ObediencePage() {
  const today = toIsoDate(new Date());
  const { celebrate } = useQuickActions();
  const { data: exercises = [], isError } = useExercises(today);
  const { data: dashboard } = useDashboard(today);
  const [command, setCommand] = useState('Assis');

  const attempts = exercises.filter((exercise) => exercise.command === command);
  const successes = attempts.filter((exercise) => exercise.success).length;
  const entries = exercises.map((exercise) => {
    const duration = exercise.aloneMinutes === null ? '' : ` ${formatDuration(exercise.aloneMinutes)}`;
    return {
      id: exercise.id,
      title: `${exercise.command}${duration} · ${exercise.success ? 'réussi' : 'raté'}`,
      detail: exercise.note,
    };
  });

  return (
    <PageLayout title="Obéissance" subtitle="Exercice d'apprentissage">
      <SplitLayout
        main={
          <Card>
            <p className="flex items-baseline justify-between">
              <span className="font-extrabold">{command}</span>
              <span className="text-[13px]">Réussite du jour : {successes} / {attempts.length}</span>
            </p>
            <ExerciseForm initialCommand={command} onCommandChange={setCommand} onSaved={celebrate} />
            {dashboard?.nextSolitudeMinutes && (
              <div>
                <p className="mb-2 text-[13px] font-bold">Durée seul</p>
                <ProgressBar label="Durée seul" value={(dashboard.currentSolitudeMinutes / dashboard.nextSolitudeMinutes) * 100} />
                <p className="mt-1.5 text-[13px] font-semibold">
                  {formatDuration(dashboard.currentSolitudeMinutes)} / {formatDuration(dashboard.nextSolitudeMinutes)} · palier suivant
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
