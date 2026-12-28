import { IconCheck } from '@tabler/icons-react';
import { useState, type FormEvent } from 'react';
import { useCommands } from '@/api/command/queries';
import { useCreateExercise, useDeleteExercise, useUpdateExercise } from '@/api/exercise/queries';
import { Button } from '@/shared/components/ui/Button';
import { ChipPicker } from '@/shared/components/ui/ChipPicker';
import { MutationError } from '@/shared/components/ui/Feedback';
import { Field } from '@/shared/components/ui/Field';
import { Segmented } from '@/shared/components/ui/Segmented';
import { ALONE } from '@/shared/exercise';
import type { Exercise } from '@/api/exercise/types';

interface ExerciseFormProps {
  initialCommand?: string;
  /** The session being changed; a new one is recorded without it. */
  exercise?: Exercise;
  onSaved?: () => void;
}

export function ExerciseForm({ initialCommand, exercise, onSaved }: ExerciseFormProps) {
  const { data } = useCommands();
  const commands = data ?? [];
  const createExercise = useCreateExercise();
  const updateExercise = useUpdateExercise();
  const deleteExercise = useDeleteExercise();
  // The command of the edited session, which may have been archived since.
  const recorded = exercise && (exercise.commandName ?? ALONE);
  const [chosen, setCommand] = useState(recorded ?? initialCommand ?? 'Assis');
  const [outcome, setOutcome] = useState<'success' | 'failure'>(exercise?.success === false ? 'failure' : 'success');

  const names = commands.map((item) => item.name);
  if (recorded && recorded !== ALONE && !names.includes(recorded)) names.push(recorded);
  // Falls back to the first command when the chosen one is not tracked (any more).
  const command = chosen === ALONE || names.includes(chosen) ? chosen : (names[0] ?? ALONE);
  const isPending = createExercise.isPending || updateExercise.isPending || deleteExercise.isPending;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const isRecorded = command === recorded;
    // A session on a command keeps the time alone it was recorded with, which the form does not show.
    const keptMinutes = isRecorded ? (exercise?.aloneMinutes ?? null) : null;
    const values = {
      commandId: isRecorded ? exercise!.commandId : (commands.find((item) => item.name === command)?.id ?? null),
      success: outcome === 'success',
      aloneMinutes: command === ALONE ? Number(data.get('aloneMinutes')) : keptMinutes,
      note: String(data.get('note')) || null,
    };
    const options = {
      onSuccess: () => {
        form.reset();
        onSaved?.();
      },
    };
    if (exercise) updateExercise.mutate({ id: exercise.id, ...values }, options);
    else createExercise.mutate(values, options);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <ChipPicker
        label="Commande travaillée"
        options={[...names, ALONE]}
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
          <input name="aloneMinutes" type="number" min={1} max={1440} required defaultValue={exercise?.aloneMinutes ?? 30} className="field" />
        </Field>
      )}
      <Field label="Note libre">
        <textarea name="note" maxLength={500} rows={2} placeholder="Ex. : calme à la fin" defaultValue={exercise?.note ?? ''} className="field resize-none" />
      </Field>
      <MutationError visible={createExercise.isError || updateExercise.isError || deleteExercise.isError} />
      {/* The command id is needed, so wait for the list. */}
      <Button type="submit" disabled={isPending || !data}>{exercise ? 'Enregistrer' : 'Valider'}</Button>
      {exercise && (
        <Button variant="secondary" disabled={isPending} onClick={() => deleteExercise.mutate(exercise.id, { onSuccess: () => onSaved?.() })}>
          Supprimer
        </Button>
      )}
    </form>
  );
}
