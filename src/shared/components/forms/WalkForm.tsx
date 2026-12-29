import { useState, type FormEvent } from 'react';
import { useCreateWalk, useDeleteWalk, useUpdateWalk } from '@/api/walk/queries';
import { Button } from '@/shared/components/ui/Button';
import { MutationError } from '@/shared/components/ui/Feedback';
import { Field } from '@/shared/components/ui/Field';
import { showSnack } from '@/shared/snackbar/store';
import { formatDuration, getDatePart, getTimePart, toDateTime } from '@/shared/lib/format';
import type { Walk } from '@/api/walk/types';

const STEP_MINUTES = 5;

interface WalkFormProps {
  /** The walk being corrected; a new one is recorded without it. */
  walk?: Walk;
  onSaved?: () => void;
}

export function WalkForm({ walk, onSaved }: WalkFormProps) {
  const createWalk = useCreateWalk();
  const updateWalk = useUpdateWalk();
  const deleteWalk = useDeleteWalk();
  // Removing a walk can be undone: it is recorded again.
  const remove = ({ id, ...removed }: Walk) =>
    deleteWalk.mutate(id, {
      onSuccess: () => {
        showSnack({ tone: 'success', text: 'Balade supprimée.', action: { label: 'Annuler', run: () => createWalk.mutate(removed) } });
        onSaved?.();
      },
    });
  const [duration, setDuration] = useState(walk?.durationMinutes ?? 30);
  const isPending = createWalk.isPending || updateWalk.isPending || deleteWalk.isPending;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = {
      // A new walk is filled in at its end.
      startedAt: walk ? `${data.get('date')}T${data.get('time')}` : toDateTime(new Date(Date.now() - duration * 60_000)),
      durationMinutes: duration,
      location: String(data.get('place')) || null,
      note: String(data.get('note')) || null,
    };
    const options = {
      onSuccess: () => {
        form.reset();
        setDuration(30);
        onSaved?.();
      },
    };
    if (walk) updateWalk.mutate({ id: walk.id, ...values }, options);
    else createWalk.mutate(values, options);
  }

  const stepClass = 'chip w-14 text-2xl';

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <button type="button" aria-label="Diminuer la durée" className={stepClass}
          onClick={() => setDuration((value) => Math.max(STEP_MINUTES, value - STEP_MINUTES))}>
          −
        </button>
        <output aria-label="Durée" className="figure text-center text-4xl">
          {formatDuration(duration)}
        </output>
        <button type="button" aria-label="Augmenter la durée" className={stepClass}
          onClick={() => setDuration((value) => value + STEP_MINUTES)}>
          +
        </button>
      </div>
      {walk && (
        <div className="flex gap-4">
          <Field label="Date">
            <input name="date" type="date" required defaultValue={getDatePart(walk.startedAt)} className="field" />
          </Field>
          <Field label="Heure de départ">
            <input name="time" type="time" required defaultValue={getTimePart(walk.startedAt)} className="field" />
          </Field>
        </div>
      )}
      <Field label="Lieu">
        {/* A walk recorded without a place can be corrected without giving one. */}
        <input name="place" required={!walk} maxLength={120} defaultValue={walk ? (walk.location ?? '') : 'Parc des Berges'} className="field" />
      </Field>
      <Field label="Note libre">
        <textarea name="note" maxLength={500} rows={2} placeholder="Ex. : rappel réussi 3 fois" defaultValue={walk?.note ?? ''} className="field resize-none" />
      </Field>
      <MutationError visible={createWalk.isError || updateWalk.isError || deleteWalk.isError} />
      <Button type="submit" disabled={isPending}>{walk ? 'Enregistrer' : 'Terminer la balade'}</Button>
      {walk && (
        <Button variant="outline" disabled={isPending} onClick={() => remove(walk)}>
          Supprimer
        </Button>
      )}
    </form>
  );
}
