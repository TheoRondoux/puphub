import { useState, type FormEvent } from 'react';
import { useCreateNeed, useDeleteNeed, useUpdateNeed } from '@/api/need/queries';
import { Button } from '@/shared/components/ui/Button';
import { MutationError } from '@/shared/components/ui/Feedback';
import { Field } from '@/shared/components/ui/Field';
import { Segmented } from '@/shared/components/ui/Segmented';
import { showSnack } from '@/shared/snackbar/store';
import { getDatePart, getTimePart, toIsoDate, toTime } from '@/shared/lib/format';
import type { Need, NeedType } from '@/api/need/types';

interface NeedFormProps {
  /** The need being corrected; a new one is recorded without it. */
  need?: Need;
  onSaved?: () => void;
}

export function NeedForm({ need, onSaved }: NeedFormProps) {
  const createNeed = useCreateNeed();
  const updateNeed = useUpdateNeed();
  const deleteNeed = useDeleteNeed();
  // Removing a need can be undone: it is recorded again.
  const remove = ({ id, ...removed }: Need) =>
    deleteNeed.mutate(id, {
      onSuccess: () => {
        showSnack({ tone: 'success', text: 'Besoin supprimé.', action: { label: 'Annuler', run: () => createNeed.mutate(removed) } });
        onSaved?.();
      },
    });
  const [type, setType] = useState<NeedType>(need?.type ?? 'PEE');
  const isPending = createNeed.isPending || updateNeed.isPending || deleteNeed.isPending;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = {
      type,
      occurredAt: `${data.get('date')}T${data.get('time')}`,
      outdoor: data.get('accident') !== 'on',
      location: String(data.get('place')) || null,
      note: String(data.get('note')) || null,
    };
    const options = {
      onSuccess: () => {
        form.reset();
        onSaved?.();
      },
    };
    if (need) updateNeed.mutate({ id: need.id, ...values }, options);
    else createNeed.mutate(values, options);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Segmented
        label="Type de besoin"
        value={type}
        onChange={setType}
        options={[
          { value: 'PEE', label: 'Pipi' },
          { value: 'POO', label: 'Caca' },
        ]}
      />
      <div className="flex gap-4">
        <Field label="Date">
          <input name="date" type="date" required defaultValue={need ? getDatePart(need.occurredAt) : toIsoDate(new Date())} className="field" />
        </Field>
        <Field label="Heure">
          <input name="time" type="time" required defaultValue={need ? getTimePart(need.occurredAt) : toTime(new Date())} className="field" />
        </Field>
      </div>
      <Field label="Lieu">
        {/* A need recorded without a place can be corrected without giving one. */}
        <input name="place" required={!need} maxLength={120} defaultValue={need ? (need.location ?? '') : 'Dehors, jardin'} className="field" />
      </Field>
      <label className="flex min-h-11 items-center gap-3 font-extrabold">
        <input name="accident" type="checkbox" defaultChecked={need?.outdoor === false} className="box" />
        C'était un accident à l'intérieur
      </label>
      <Field label="Note libre">
        <textarea name="note" maxLength={500} rows={2} placeholder="Ex. : content après la sieste" defaultValue={need?.note ?? ''} className="field resize-none" />
      </Field>
      <MutationError visible={createNeed.isError || updateNeed.isError || deleteNeed.isError} />
      <Button type="submit" disabled={isPending}>Enregistrer</Button>
      {need && (
        <Button variant="outline" disabled={isPending} onClick={() => remove(need)}>
          Supprimer
        </Button>
      )}
    </form>
  );
}
