import type { FormEvent, InputHTMLAttributes } from 'react';
import { Button } from './Button';
import { Field } from './Field';
import { Modal } from './Modal';

export type EditField = InputHTMLAttributes<HTMLInputElement> & { name: string; label: string };

interface EditDialogProps {
  title: string;
  fields: EditField[];
  onSave: (values: Record<string, string>) => void;
  /** Shows a delete button when given. */
  onDelete?: () => void;
  onClose: () => void;
}

/** Dialog editing a few values at once, each field starting from its `defaultValue`. */
export function EditDialog({ title, fields, onSave, onDelete, onClose }: EditDialogProps) {
  return (
    <Modal title={title} onClose={onClose}>
      {(close) => (
        <form
          onSubmit={(event: FormEvent<HTMLFormElement>) => {
            event.preventDefault();
            onSave(Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>);
            close();
          }}
          className="flex flex-col gap-3"
        >
          {fields.map(({ label, ...input }, index) => (
            <Field key={input.name} label={label}>
              <input {...input} autoFocus={index === 0} required className="field" />
            </Field>
          ))}
          <Button type="submit">Enregistrer</Button>
          {onDelete && (
            <Button
              variant="secondary"
              onClick={() => {
                onDelete();
                close();
              }}
            >
              Supprimer
            </Button>
          )}
        </form>
      )}
    </Modal>
  );
}
