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
