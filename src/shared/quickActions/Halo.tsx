import type { ReactNode } from 'react';

/** Rays of light, long and short in turn, slowly turning around what has been won. */
export function Halo({ children }: { children: ReactNode }) {
  return (
    <div className="halo">
      <svg viewBox="0 0 400 400" aria-hidden>
        {Array.from({ length: 18 }, (_, index) => (
          <rect key={index} x="197" y={index % 2 ? 30 : 4} width="6" height={index % 2 ? 30 : 56} rx="3"
            transform={`rotate(${index * 20} 200 200)`} />
        ))}
      </svg>
      {children}
    </div>
  );
}
