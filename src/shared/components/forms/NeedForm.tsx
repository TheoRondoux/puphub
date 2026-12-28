import { IconDroplet, IconPaw } from '@tabler/icons-react';
import { useState, type FormEvent } from 'react';
import { useCreateNeed } from '@/api/need/queries';
import { Button } from '@/shared/components/ui/Button';
import { MutationError } from '@/shared/components/ui/Feedback';
import { Field } from '@/shared/components/ui/Field';
import { Segmented } from '@/shared/components/ui/Segmented';
import { toIsoDate, toTime } from '@/shared/lib/format';
import type { NeedType } from '@/api/need/types';

export function NeedForm({ onSaved }: { onSaved?: () => void }) {
  const createNeed = useCreateNeed();
  const [type, setType] = useState<NeedType>('PEE');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    createNeed.mutate(
      {
        type,
        occurredAt: `${data.get('date')}T${data.get('time')}`,
        outdoor: data.get('accident') !== 'on',
        location: String(data.get('place')),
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
      <Segmented
        label="Type de besoin"
        value={type}
        onChange={setType}
        options={[
          { value: 'PEE', label: <><IconDroplet size={18} aria-hidden />Pipi</> },
          { value: 'POO', label: <><IconPaw size={18} aria-hidden />Caca</> },
        ]}
      />
      <div className="flex gap-2.5">
        <Field label="Date">
          <input name="date" type="date" required defaultValue={toIsoDate(new Date())} className="field" />
        </Field>
        <Field label="Heure">
          <input name="time" type="time" required defaultValue={toTime(new Date())} className="field" />
        </Field>
      </div>
      <Field label="Lieu">
        <input name="place" required maxLength={120} defaultValue="Dehors, jardin" className="field" />
      </Field>
      <label className="flex min-h-11 items-center gap-3 font-bold">
        <input name="accident" type="checkbox" className="size-5 accent-caramel" />
        C'était un accident à l'intérieur
      </label>
      <Field label="Note libre">
        <textarea name="note" maxLength={500} rows={2} placeholder="Ex. : content après la sieste" className="field resize-none" />
      </Field>
      <MutationError visible={createNeed.isError} />
      <Button type="submit" disabled={createNeed.isPending}>Enregistrer</Button>
    </form>
  );
}
