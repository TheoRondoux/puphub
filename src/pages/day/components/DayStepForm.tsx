import { useState, type FormEvent } from 'react';
import { useDeleteDayStep, useSaveDayStep } from '@/api/day/queries';
import { Button } from '@/shared/components/ui/Button';
import { MutationError } from '@/shared/components/ui/Feedback';
import { Field } from '@/shared/components/ui/Field';
import { Segmented } from '@/shared/components/ui/Segmented';
import type { DayStep, StepStatus, StepCategory } from '@/api/day/types';

interface DayStepFormProps {
  /** Absent when creating a new step. */
  step?: DayStep;
  date: string;
  onDone: () => void;
}

const stepCategories: { value: StepCategory; label: string }[] = [
  { value: 'MEAL', label: 'Repas' },
  { value: 'WALK', label: 'Sortie' },
  { value: 'EXERCISE', label: 'Exercice' },
  { value: 'SOLITUDE', label: 'Solitude' },
  { value: 'OTHER', label: 'Autre' },
];

export function DayStepForm({ step, date, onDone }: DayStepFormProps) {
  const saveStep = useSaveDayStep(date);
  const deleteStep = useDeleteDayStep();
  const [status, setStatus] = useState<StepStatus>(step?.status ?? 'TODO');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    saveStep.mutate(
      {
        id: step?.id,
        step: {
          titleCode: step?.titleCode ?? null,
          title: step ? step.title : String(data.get('title')),
          category: step?.category ?? (String(data.get('category')) as StepCategory),
          status,
          plannedTime: String(data.get('plannedTime')),
          actualTime: String(data.get('actualTime') ?? '') || null,
          location: String(data.get('place')) || null,
          note: String(data.get('note')) || null,
        },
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
            <input name="title" required maxLength={80} className="field" />
          </Field>
          <Field label="Type">
            <select name="category" className="field">
              {stepCategories.map((type) => (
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
        <input name="place" maxLength={120} defaultValue={step?.location ?? ''} className="field" />
      </Field>
      <Field label="Note libre">
        <textarea name="note" rows={3} maxLength={500} defaultValue={step?.note ?? ''} placeholder="Ex. : a mangé la moitié" className="field resize-none" />
      </Field>
      <MutationError visible={saveStep.isError || deleteStep.isError} />
      <Button type="submit" disabled={saveStep.isPending}>Enregistrer</Button>
      {step && (
        <Button
          variant="secondary"
          disabled={deleteStep.isPending}
          onClick={() => deleteStep.mutate(step.id, { onSuccess: onDone })}
        >
          Supprimer l'étape
        </Button>
      )}
    </form>
  );
}
