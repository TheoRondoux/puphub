import type { ReactNode } from 'react';

export function Tag({ children }: { children: ReactNode }) {
  return <span className="rounded-full bg-sand px-3 py-1.5 text-sm font-bold">{children}</span>;
}
