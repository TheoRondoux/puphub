import { useState, type FormEvent } from 'react';
import { useCreateWalk } from '@/api/walk/queries';
import { Button } from '@/shared/components/ui/Button';
import { MutationError } from '@/shared/components/ui/Feedback';
import { Field } from '@/shared/components/ui/Field';
import { formatDuration, toDateTime } from '@/shared/lib/format';

const STEP_MINUTES = 5;

export function WalkForm({ onSaved }: { onSaved?: () => void }) {
  const createWalk = useCreateWalk();
  const [duration, setDuration] = useState(30);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    createWalk.mutate(
      {
        // The form is filled in at the end of the walk.
        startedAt: toDateTime(new Date(Date.now() - duration * 60_000)),
        durationMinutes: duration,
        location: String(data.get('place')),
        note: String(data.get('note')) || null,
      },
      {
        onSuccess: () => {
          form.reset();
          setDuration(30);
          onSaved?.();
        },
      },
    );
  }

  const stepClass = 'h-12 w-12 rounded-2xl border border-caramel bg-cream text-2xl font-bold';

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <button type="button" aria-label="Diminuer la durée" className={stepClass}
          onClick={() => setDuration((value) => Math.max(STEP_MINUTES, value - STEP_MINUTES))}>
          −
        </button>
        <output aria-label="Durée" className="text-3xl font-extrabold text-ochre">
          {formatDuration(duration)}
        </output>
        <button type="button" aria-label="Augmenter la durée" className={stepClass}
          onClick={() => setDuration((value) => value + STEP_MINUTES)}>
          +
        </button>
      </div>
      <Field label="Lieu">
        <input name="place" required maxLength={120} defaultValue="Parc des Berges" className="field" />
      </Field>
      <Field label="Note libre">
        <textarea name="note" maxLength={500} rows={2} placeholder="Ex. : rappel réussi 3 fois" className="field resize-none" />
      </Field>
      <MutationError visible={createWalk.isError} />
      <Button type="submit" disabled={createWalk.isPending}>Terminer la balade</Button>
    </form>
  );
}
