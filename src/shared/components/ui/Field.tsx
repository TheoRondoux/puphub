import type { ReactNode } from 'react';

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex min-w-0 flex-1 flex-col gap-0.5 text-[13px] font-extrabold">
      {label}
      {children}
    </label>
  );
}
