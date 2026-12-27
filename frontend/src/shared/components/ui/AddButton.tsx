import { IconPlus } from '@tabler/icons-react';
import type { ReactNode } from 'react';

export function AddButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center justify-center gap-1 rounded-full border-2 border-dashed border-ochre px-3 py-1.5 text-sm font-bold text-ochre"
    >
      <IconPlus size={16} aria-hidden />
      {children}
    </button>
  );
}
