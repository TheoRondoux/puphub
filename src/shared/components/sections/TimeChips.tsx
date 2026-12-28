import { useState } from 'react';
import { AddDialog } from '@/shared/components/ui/AddDialog';
import { EditDialog } from '@/shared/components/ui/EditDialog';

interface TimeChipsProps {
  /** Names the group, e.g. "Heures de sortie". */
  label: string;
  /** French article of `noun`. */
  article: 'la' | 'le';
  /** Names one time in the dialogs and buttons, e.g. "sortie". */
  noun: string;
  times: string[];
  /** Most times the back end accepts. */
  max: number;
  onChange: (times: string[]) => void;
}

const sortUnique = (times: string[]) => [...new Set(times)].sort();

/** A list of times of day that can be added, changed and removed. */
export function TimeChips({ label, article, noun, times, max, onChange }: TimeChipsProps) {
  const [edited, setEdited] = useState<string | null>(null);
  const others = times.filter((time) => time !== edited);

  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {times.map((time) => (
        <button
          key={time}
          type="button"
          aria-label={`Modifier ${article} ${noun} de ${time}`}
          onClick={() => setEdited(time)}
          className="rounded-full bg-sand px-3 py-1.5 text-sm font-bold"
        >
          {time}
        </button>
      ))}
      {times.length < max && (
        <AddDialog
          buttonLabel="Ajouter"
          title={`Nouvelle heure de ${noun}`}
          inputLabel={`Heure de ${noun}`}
          inputType="time"
          onAdd={(time) => {
            if (!times.includes(time)) onChange(sortUnique([...times, time]));
          }}
        />
      )}
      {edited !== null && (
        <EditDialog
          title={`Modifier ${article} ${noun}`}
          fields={[{ name: 'time', label: `Heure de ${noun}`, type: 'time', defaultValue: edited }]}
          onSave={({ time }) => {
            if (time !== edited) onChange(sortUnique([...others, time]));
          }}
          onDelete={() => onChange(others)}
          onClose={() => setEdited(null)}
        />
      )}
    </div>
  );
}
