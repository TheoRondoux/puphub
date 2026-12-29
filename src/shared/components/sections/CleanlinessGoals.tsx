import { useState } from 'react';
import { useGoals } from '@/api/goal/queries';
import { Loading, QueryError } from '@/shared/components/ui/Feedback';
import { LogLine } from '@/shared/components/ui/LogLine';
import { Modal } from '@/shared/components/ui/Modal';
import { GoalsForm } from '@/shared/components/forms/GoalsForm';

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
