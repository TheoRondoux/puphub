import { IconPlus } from '@tabler/icons-react';
import type { ReactNode } from 'react';

interface AddButtonProps {
  children: ReactNode;
  onClick: () => void;
  /** Names the button when "Ajouter" alone would be ambiguous. */
  label?: string;
}

export function AddButton({ children, onClick, label }: AddButtonProps) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="chip chip-ghost">
      <IconPlus size={16} aria-hidden />
      {children}
    </button>
  );
}
