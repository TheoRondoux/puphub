import type { ReactNode } from 'react';

interface SegmentedProps<T extends string> {
  label: string;
  options: { value: T; label: ReactNode }[];
  value: T;
  onChange: (value: T) => void;
}

export function Segmented<T extends string>({ label, options, value, onChange }: SegmentedProps<T>) {
  return (
    <div role="group" aria-label={label} className="flex rounded-2xl bg-sand p-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className="flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl font-extrabold aria-pressed:bg-ochre aria-pressed:text-cream"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
