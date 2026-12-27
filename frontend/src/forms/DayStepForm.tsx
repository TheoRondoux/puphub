import { useState, type FormEvent } from 'react';
import { useDeleteDayStep, useSaveDayStep } from '../api/queries';
import type { DayStep, StepStatus, StepType } from '../api/types';
import { Field, MutationError, PrimaryButton, Segmented } from '../components/ui';
import { toIsoDate } from '../lib/format';

interface DayStepFormProps {
  /** Absent when creating a new step. */
  step?: DayStep;
  onDone: () => void;
}

const stepTypes: { value: StepType; label: string }[] = [
  { value: 'MEAL', label: 'Repas' },
  { value: 'WALK', label: 'Sortie' },
  { value: 'EXERCISE', label: 'Exercice' },
  { value: 'SOLITUDE', label: 'Solitude' },
];

export function DayStepForm({ step, onDone }: DayStepFormProps) {
  const saveStep = useSaveDayStep();
  const deleteStep = useDeleteDayStep();
  const [status, setStatus] = useState<StepStatus>(step?.status ?? 'TODO');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    saveStep.mutate(
      {
        id: step?.id,
        date: step?.date ?? toIsoDate(new Date()),
        type: step?.type ?? (String(data.get('type')) as StepType),
        title: step?.title ?? String(data.get('title')),
        plannedTime: String(data.get('plannedTime')),
        actualTime: String(data.get('actualTime') ?? '') || null,
        place: String(data.get('place')),
        note: String(data.get('note')),
        status,
      },
      { onSuccess: onDone },
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      {step ? (
        <Segmented
          label="Statut"
          value={status}
          onChange={setStatus}
          options={[
            { value: 'DONE', label: 'Faite' },
            { value: 'PARTIAL', label: 'Partielle' },
            { value: 'MISSED', label: 'Manquée' },
          ]}
        />
      ) : (
        <>
          <Field label="Titre">
            <input name="title" required className="field" />
          </Field>
          <Field label="Type">
            <select name="type" className="field">
              {stepTypes.map((type) => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>
          </Field>
        </>
      )}
      <div className="flex gap-2.5">
        <Field label="Heure prévue">
          <input name="plannedTime" type="time" required defaultValue={step?.plannedTime} className="field" />
        </Field>
        {step && (
          <Field label="Heure réelle">
            <input name="actualTime" type="time" defaultValue={step.actualTime ?? ''} className="field" />
          </Field>
        )}
      </div>
      <Field label="Lieu">
        <input name="place" defaultValue={step?.place} className="field" />
      </Field>
      <Field label="Note libre">
        <textarea name="note" rows={3} defaultValue={step?.note} placeholder="Ex. : a mangé la moitié" className="field resize-none" />
      </Field>
      <MutationError visible={saveStep.isError || deleteStep.isError} />
      <PrimaryButton disabled={saveStep.isPending}>Enregistrer</PrimaryButton>
      {step && (
        <button
          type="button"
          disabled={deleteStep.isPending}
          onClick={() => deleteStep.mutate(step.id, { onSuccess: onDone })}
          className="min-h-11 rounded-2xl border border-ochre font-bold text-ochre"
        >
          Supprimer l'étape
        </button>
      )}
    </form>
  );
}
