import { IconDroplet, IconMoon, IconPencil, IconSun } from '@tabler/icons-react';
import { useState, type FormEvent } from 'react';
import { useGoals, useUpdateGoals } from '@/api/goal/queries';
import { Button } from '@/shared/components/ui/Button';
import { Loading, MutationError, QueryError } from '@/shared/components/ui/Feedback';
import { Field } from '@/shared/components/ui/Field';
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
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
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
  if (!goals) return <Loading />;

  const rows = [
    { Icon: IconMoon, label: 'Propre la nuit', value: `${goals.nightStreakGoal} nuits d'affilée` },
    { Icon: IconSun, label: 'Propre le jour', value: `${goals.dayStreakGoal} jours d'affilée` },
  ];

  return (
    <section aria-label="Objectifs de propreté" className="mt-4 flex flex-col gap-2.5">
      <h3 className="flex items-center gap-2 text-[17px] font-extrabold">
        <IconDroplet size={20} aria-hidden className="text-ink" />
        Objectifs de propreté
      </h3>
      <div className="flex flex-wrap gap-2">
        {rows.map(({ Icon, label, value }) => (
          <button
            key={label}
            type="button"
            aria-label={`Modifier l'objectif : ${label}`}
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-1.5 rounded-full bg-sand px-3 py-1.5 text-sm font-bold"
          >
            <Icon size={16} aria-hidden />
            {value}
            <IconPencil size={14} aria-hidden />
          </button>
        ))}
      </div>
      {isEditing && (
        <Modal title="Objectifs de propreté" onClose={() => setIsEditing(false)}>
          {(close) => <GoalsForm goals={goals} onSaved={() => close()} />}
        </Modal>
      )}
    </section>
  );
}
