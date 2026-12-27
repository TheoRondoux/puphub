import type { ReactNode } from 'react';

/** Two columns on large screens, stacked on phones. */
export function SplitLayout({ main, aside }: { main: ReactNode; aside: ReactNode }) {
  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      {main}
      {aside}
    </div>
  );
}
