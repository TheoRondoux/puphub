interface ChipPickerProps {
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}

export function ChipPicker({ label, options, value, onChange }: ChipPickerProps) {
  return (
    <div role="group" aria-label={label} className="chips">
      {options.map((option) => (
        <button key={option} type="button" aria-pressed={option === value} onClick={() => onChange(option)} className="chip">
          {option}
        </button>
      ))}
    </div>
  );
}
