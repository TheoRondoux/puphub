import { IconPlus } from '@tabler/icons-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="mb-4">
      <h1 className="text-[26px] font-extrabold lg:text-[32px]">{title}</h1>
      {subtitle && <p className="text-sm lg:text-base">{subtitle}</p>}
    </header>
  );
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex min-w-0 flex-1 flex-col gap-1.5 text-[13px] font-bold">
      {label}
      {children}
    </label>
  );
}

export function PrimaryButton({ className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="submit"
      className={`bg-brand flex min-h-12 items-center justify-center gap-1.5 rounded-2xl px-4 font-extrabold disabled:opacity-60 ${className}`}
      {...props}
    />
  );
}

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

interface ChipPickerProps {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}

export function ChipPicker({ label, options, value, onChange }: ChipPickerProps) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === value}
          onClick={() => onChange(option)}
          className="min-h-11 rounded-full border border-caramel bg-milk px-4 font-bold aria-pressed:border-ochre aria-pressed:bg-ochre aria-pressed:text-cream"
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export function ProgressBar({ label, value }: { label: string; value: number }) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value)}
      className="h-2 overflow-hidden rounded-full bg-sand"
    >
      <div className="h-full rounded-full bg-linear-to-r from-caramel to-ochre" style={{ width: `${value}%` }} />
    </div>
  );
}

export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex h-7 w-[46px] shrink-0 justify-start rounded-full bg-caramel p-[3px] aria-checked:justify-end aria-checked:bg-ochre"
    >
      <span className="size-[22px] rounded-full bg-cream" />
    </button>
  );
}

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

export function QueryError() {
  return (
    <p role="alert" className="card p-4 font-bold">
      Impossible de charger les données. Vérifie ta connexion puis recharge la page.
    </p>
  );
}

export function MutationError({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <p role="alert" className="font-bold text-ochre">
      L'enregistrement a échoué. Réessaie.
    </p>
  );
}

export const Loading = () => <p role="status">Chargement…</p>;
