import { IconCheck } from '@tabler/icons-react';
import { useSolitudeSteps } from '@/api/solitudeStep/queries';
import { Meter } from '@/shared/components/ui/Meter';
import { formatDuration } from '@/shared/lib/format';
import { SOLITUDE } from '@/pages/obedience/filters';

export function SolitudeProgress() {
  const { data: steps } = useSolitudeSteps();
  if (!steps) return null;
  const sorted = [...steps].sort((a, b) => a.minutes - b.minutes);
  const next = sorted.find((step) => !step.reached);
  const reached = sorted.filter((step) => step.reached).at(-1)?.minutes ?? 0;

  return (
    <section aria-label={SOLITUDE}>
      <h2 className="heading">{SOLITUDE}</h2>
      {next && (
        <div className="line">
          <div className="flex-1">
            <b className="block">{formatDuration(reached)} sur {formatDuration(next.minutes)}</b>
            <span className="detail mb-1">Palier suivant</span>
            <Meter label="Palier suivant" value={(reached / next.minutes) * 100} />
          </div>
        </div>
      )}
      <h2 className="heading">Paliers</h2>
      <ol className="grid grid-cols-4 gap-y-4 text-center">
        {sorted.map((step) => (
          <li key={step.id} className={`flex flex-col items-center gap-2 ${step.reached ? 'done' : step === next ? 'next' : ''}`}>
            <span className="dot m-0" role="img" aria-label={step.reached ? 'Réussi' : step === next ? 'En cours' : 'À venir'}>
              {step.reached && <IconCheck aria-hidden />}
            </span>
            <b className={step === next ? 'text-ochre' : ''}>{formatDuration(step.minutes)}</b>
          </li>
        ))}
      </ol>
    </section>
  );
}
