import { IconMoon, IconSun } from '@tabler/icons-react';
import { useState, type FormEvent } from 'react';
import { useGoals, useUpdateGoals } from '@/api/goal/queries';
import { Button } from '@/shared/components/ui/Button';
import { Card } from '@/shared/components/ui/Card';
import { Loading, MutationError, QueryError } from '@/shared/components/ui/Feedback';
import { Field } from '@/shared/components/ui/Field';
import { Modal } from '@/shared/components/ui/Modal';
import { SectionTitle } from '@/shared/components/ui/SectionTitle';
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
    <section aria-label="Objectifs de propreté">
      <Card>
        <SectionTitle>Objectifs de propreté</SectionTitle>
        <ul className="flex flex-col gap-2">
          {rows.map(({ Icon, label, value }) => (
            <li key={label} className="flex items-center gap-3 rounded-2xl bg-sand px-3.5 py-3">
              <Icon size={20} aria-hidden className="shrink-0 text-ochre" />
              <span className="flex-1 font-extrabold">{label}</span>
              <span className="text-sm">{value}</span>
            </li>
          ))}
        </ul>
        <Button variant="secondary" onClick={() => setIsEditing(true)}>Modifier les objectifs</Button>
      </Card>
      {isEditing && (
        <Modal title="Objectifs de propreté" onClose={() => setIsEditing(false)}>
          {(close) => <GoalsForm goals={goals} onSaved={() => close()} />}
        </Modal>
      )}
    </section>
  );
}
