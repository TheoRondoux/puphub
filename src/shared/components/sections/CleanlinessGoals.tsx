import { useState, type FormEvent } from 'react';
import { useGoals, useUpdateGoals } from '@/api/goal/queries';
import { Button } from '@/shared/components/ui/Button';
import { Loading, MutationError, QueryError } from '@/shared/components/ui/Feedback';
import { Field } from '@/shared/components/ui/Field';
import { LogLine } from '@/shared/components/ui/LogLine';
import { Modal } from '@/shared/components/ui/Modal';
import type { Goals } from '@/api/goal/types';

/** Limits set by the back end. */
const MIN_STREAK = 1;
const MAX_STREAK = 365;

function GoalsForm({ goals, onSaved }: { goals: Goals; onSaved: () => void }) {
  const updateGoals = useUpdateGoals();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    updateGoals.mutate(
      { nightStreakGoal: Number(data.get('nights')), dayStreakGoal: Number(data.get('days')) },
      { onSuccess: onSaved },
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Field label="Nuits d'affilée sans accident">
        <input name="nights" type="number" min={MIN_STREAK} max={MAX_STREAK} required
          defaultValue={goals.nightStreakGoal} className="field" />
      </Field>
      <Field label="Jours d'affilée sans accident">
        <input name="days" type="number" min={MIN_STREAK} max={MAX_STREAK} required
          defaultValue={goals.dayStreakGoal} className="field" />
      </Field>
      <p className="text-[13px]">Un succès déjà débloqué le reste.</p>
      <MutationError visible={updateGoals.isError} />
      <Button type="submit" disabled={updateGoals.isPending}>Enregistrer</Button>
    </form>
  );
}

/** What it takes to unlock the two cleanliness achievements. */
export function CleanlinessGoals() {
  const { data: goals, isError } = useGoals();
  const [isEditing, setIsEditing] = useState(false);
  if (isError) return <QueryError />;
  if (!goals) return <Loading heading />;

  const rows = [
    { label: 'Propre la nuit', value: `${goals.nightStreakGoal} nuits de suite sans accident` },
    { label: 'Propre le jour', value: `${goals.dayStreakGoal} jours de suite sans accident` },
  ];

  return (
    <section aria-label="Objectifs de propreté">
      <h2 className="heading">Propreté</h2>
      <ul>
        {rows.map(({ label, value }) => (
          <LogLine key={label} title={label} detail={value} editLabel={`Modifier l'objectif : ${label}`}
            onEdit={() => setIsEditing(true)} />
        ))}
      </ul>
      {isEditing && (
        <Modal title="Objectifs de propreté" onClose={() => setIsEditing(false)}>
          {(close) => <GoalsForm goals={goals} onSaved={() => close()} />}
        </Modal>
      )}
    </section>
  );
}
