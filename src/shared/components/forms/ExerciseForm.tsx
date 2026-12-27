import { IconCheck } from '@tabler/icons-react';
import { useState, type FormEvent } from 'react';
import { useCreateExercise, useGoals } from '@/api/queries';
import { Button } from '@/shared/components/ui/Button';
import { ChipPicker } from '@/shared/components/ui/ChipPicker';
import { MutationError } from '@/shared/components/ui/Feedback';
import { Field } from '@/shared/components/ui/Field';
import { Segmented } from '@/shared/components/ui/Segmented';
import { toIsoDate } from '@/shared/lib/format';
import type { Achievement } from '@/api/types';

/** Pseudo-command used to log time the puppy spent alone. */
const ALONE = 'Seul';

interface ExerciseFormProps {
  initialCommand?: string;
  onCommandChange?: (command: string) => void;
  onSaved?: (unlocked: Achievement | null) => void;
}

export function ExerciseForm({ initialCommand, onCommandChange, onSaved }: ExerciseFormProps) {
  const { data: goals } = useGoals();
  const createExercise = useCreateExercise();
  const [command, setCommand] = useState(initialCommand ?? 'Assis');
  const [outcome, setOutcome] = useState<'success' | 'failure'>('success');

  function selectCommand(value: string) {
    setCommand(value);
    onCommandChange?.(value);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    createExercise.mutate(
      {
        date: toIsoDate(new Date()),
        command,
        success: outcome === 'success',
        aloneMinutes: data.get('aloneMinutes') ? Number(data.get('aloneMinutes')) : null,
        note: String(data.get('note')),
      },
      {
        onSuccess: ({ unlockedAchievement }) => {
          form.reset();
          onSaved?.(unlockedAchievement);
        },
      },
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <ChipPicker
        label="Commande travaillée"
        options={[...(goals?.commands ?? []), ALONE]}
        value={command}
        onChange={selectCommand}
      />
      <Segmented
        label="Résultat"
        value={outcome}
        onChange={setOutcome}
        options={[
          { value: 'success', label: <><IconCheck size={18} aria-hidden />Réussi</> },
          { value: 'failure', label: 'Raté' },
        ]}
      />
      {command === ALONE && (
        <Field label="Durée seul (minutes)">
          <input name="aloneMinutes" type="number" min={1} required defaultValue={30} className="field" />
        </Field>
      )}
      <Field label="Note libre">
        <textarea name="note" rows={2} placeholder="Ex. : calme à la fin" className="field resize-none" />
      </Field>
      <MutationError visible={createExercise.isError} />
      <Button type="submit" disabled={createExercise.isPending}>Valider</Button>
    </form>
  );
}
