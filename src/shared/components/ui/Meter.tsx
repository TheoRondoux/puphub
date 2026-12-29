export function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value)} className="meter">
      <i style={{ width: `${value}%` }} />
    </div>
  );
}
