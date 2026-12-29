import { useState, type FormEvent } from 'react';
import { AddButton } from './AddButton';
import { Button } from './Button';
import { Field } from './Field';
import { Modal, type CloseModal } from './Modal';

interface AddDialogProps {
  buttonLabel: string;
  /** Accessible name of the button, when its text is too short on its own. */
  ariaLabel?: string;
  title: string;
  inputLabel: string;
  inputType?: 'text' | 'time' | 'number';
  onAdd: (value: string) => void;
}

/** "Add" chip that opens a one-field form in a dialog. */
export function AddDialog({ buttonLabel, ariaLabel, title, inputLabel, inputType = 'text', onAdd }: AddDialogProps) {
  const [isOpen, setIsOpen] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>, close: CloseModal) {
    event.preventDefault();
    const value = String(new FormData(event.currentTarget).get('value')).trim();
    if (value) onAdd(value);
    close();
  }

  return (
    <>
      <AddButton label={ariaLabel} onClick={() => setIsOpen(true)}>{buttonLabel}</AddButton>
      {isOpen && (
        <Modal title={title} onClose={() => setIsOpen(false)}>
          {(close) => (
            <form onSubmit={(event) => handleSubmit(event, close)} className="flex flex-col gap-4">
              <Field label={inputLabel}>
                <input
                  name="value"
                  type={inputType}
                  min={inputType === 'number' ? 1 : undefined}
                  autoFocus
                  required
                  className="field"
                />
              </Field>
              <Button type="submit">Ajouter</Button>
            </form>
          )}
        </Modal>
      )}
    </>
  );
}
