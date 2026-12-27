import { useState, type FormEvent } from 'react';
import { AddButton } from '@/shared/components/ui/AddButton';
import { Button } from '@/shared/components/ui/Button';

interface AddInlineProps {
  buttonLabel: string;
  inputLabel: string;
  inputType?: 'text' | 'time' | 'number';
  onAdd: (value: string) => void;
}

/** "Add" chip that turns into a one-field form. */
export function AddInline({ buttonLabel, inputLabel, inputType = 'text', onAdd }: AddInlineProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) return <AddButton onClick={() => setIsOpen(true)}>{buttonLabel}</AddButton>;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = String(new FormData(event.currentTarget).get('value')).trim();
    if (value) onAdd(value);
    setIsOpen(false);
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full gap-2">
      <input
        name="value"
        type={inputType}
        min={inputType === 'number' ? 1 : undefined}
        aria-label={inputLabel}
        placeholder={inputLabel}
        autoFocus
        required
        className="field"
      />
      <Button type="submit">OK</Button>
    </form>
  );
}
