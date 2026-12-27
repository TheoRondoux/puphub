import type { HTMLAttributes } from 'react';

export function Card({ className = '', ...props }: HTMLAttributes<HTMLElement>) {
  return <section className={`card flex flex-col gap-3 p-5 ${className}`} {...props} />;
}
