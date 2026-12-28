export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex h-7 w-[46px] shrink-0 justify-start rounded-full bg-ink/25 p-[3px] aria-checked:justify-end aria-checked:bg-caramel"
    >
      <span className="size-[22px] rounded-full bg-cream" />
    </button>
  );
}
