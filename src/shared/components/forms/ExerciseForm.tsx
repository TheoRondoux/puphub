import { IconCheck } from '@tabler/icons-react';
import { useState, type FormEvent } from 'react';
import { useCommands } from '@/api/command/queries';
import { useCreateExercise } from '@/api/exercise/queries';
import { Button } from '@/shared/components/ui/Button';
import { ChipPicker } from '@/shared/components/ui/ChipPicker';
import { MutationError } from '@/shared/components/ui/Feedback';
import { Field } from '@/shared/components/ui/Field';
import { Segmented } from '@/shared/components/ui/Segmented';

/** Pseudo-command used to log time the puppy spent alone. */
const ALONE = 'Seul';

interface ExerciseFormProps {
  initialCommand?: string;
  /** Leaves out the time spent alone. */
  commandsOnly?: boolean;
  onSaved?: () => void;
}

export function ExerciseForm({ initialCommand, commandsOnly = false, onSaved }: ExerciseFormProps) {
  const { data: commands = [] } = useCommands();
  const createExercise = useCreateExercise();
  const [command, setCommand] = useState(initialCommand ?? 'Assis');
  const [outcome, setOutcome] = useState<'success' | 'failure'>('success');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    createExercise.mutate(
      {
        commandId: commands.find((item) => item.name === command)?.id ?? null,
        success: outcome === 'success',
        aloneMinutes: data.get('aloneMinutes') ? Number(data.get('aloneMinutes')) : null,
        note: String(data.get('note')) || null,
      },
      {
        onSuccess: () => {
          form.reset();
          onSaved?.();
        },
      },
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <ChipPicker
        label="Commande travaillée"
        options={[...commands.map((item) => item.name), ...(commandsOnly ? [] : [ALONE])]}
        value={command}
        onChange={setCommand}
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
          <input name="aloneMinutes" type="number" min={1} max={1440} required defaultValue={30} className="field" />
        </Field>
      )}
      <Field label="Note libre">
        <textarea name="note" maxLength={500} rows={2} placeholder="Ex. : calme à la fin" className="field resize-none" />
      </Field>
      <MutationError visible={createExercise.isError} />
      {/* The command id is needed, so wait for the list. */}
      <Button type="submit" disabled={createExercise.isPending || commands.length === 0}>Valider</Button>
    </form>
  );
}
