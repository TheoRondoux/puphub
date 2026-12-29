import { type FormEvent } from 'react';
import { useUpdateGoals } from '@/api/goal/queries';
import { Button } from '@/shared/components/ui/Button';
import { MutationError } from '@/shared/components/ui/Feedback';
import { Field } from '@/shared/components/ui/Field';
import type { Goals } from '@/api/goal/types';

/** Limits set by the back end. */
const MIN_STREAK = 1;
const MAX_STREAK = 365;

export function GoalsForm({ goals, onSaved }: { goals: Goals; onSaved: () => void }) {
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
