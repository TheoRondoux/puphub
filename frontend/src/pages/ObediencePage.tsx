import { useState } from 'react';
import { useDashboard, useExercises } from '../api/queries';
import { useQuickActions } from '../components/quickActionContext';
import { PageHeader, ProgressBar, QueryError } from '../components/ui';
import { ExerciseForm } from '../forms/ExerciseForm';
import { formatDuration, toIsoDate } from '../lib/format';

export function ObediencePage() {
  const today = toIsoDate(new Date());
  const { celebrate } = useQuickActions();
  const { data: exercises = [], isError } = useExercises(today);
  const { data: dashboard } = useDashboard(today);
  const [command, setCommand] = useState('Assis');

  const attempts = exercises.filter((exercise) => exercise.command === command);
  const successes = attempts.filter((exercise) => exercise.success).length;

  return (
    <>
      <PageHeader title="Obéissance" subtitle="Exercice d'apprentissage" />
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <div className="card flex flex-col gap-4 p-4">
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
        </div>
        <section aria-label="Ce jour">
          <h2 className="mb-2.5 text-lg font-extrabold">Ce jour</h2>
          {isError && <QueryError />}
          <ul className="flex flex-col gap-2">
            {exercises.map((exercise) => (
              <li key={exercise.id} className="rounded-2xl bg-sand px-3.5 py-3">
                <div className="font-extrabold">
                  {exercise.command}
                  {exercise.aloneMinutes !== null && ` ${formatDuration(exercise.aloneMinutes)}`} · {exercise.success ? 'réussi' : 'raté'}
                </div>
                <div className="text-[13px]">{exercise.note}</div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
