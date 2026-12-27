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
