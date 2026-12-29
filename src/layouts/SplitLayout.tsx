import type { ReactNode } from 'react';

/** The open notebook: two pages side by side on large screens. */
export function SplitLayout({ left, right }: { left: ReactNode; right: ReactNode }) {
  return (
    <div className="grid flex-1 grid-cols-2">
      <section className="min-w-0 px-10 py-7">{left}</section>
      <section className="min-w-0 border-l-2 border-dashed border-rule px-10 py-7">{right}</section>
    </div>
  );
}
