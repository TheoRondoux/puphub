import { useAddSolitudeStep, useSolitudeSteps } from '@/api/solitudeStep/queries';
import { AddDialog } from '@/shared/components/ui/AddDialog';
import { Loading, MutationError, QueryError } from '@/shared/components/ui/Feedback';
import { formatDuration } from '@/shared/lib/format';

export function SolitudeGoals() {
  const { data: steps, isError } = useSolitudeSteps();
  const addStep = useAddSolitudeStep();
  if (isError) return <QueryError />;
  if (!steps) return <Loading shape="chips" heading />;

  return (
    <section aria-label="Paliers de solitude">
      <h2 className="heading">Paliers de solitude</h2>
      <ul className="chips">
        {/* Reached steps are circled in the accent colour. */}
        {steps.map((step) => (
          <li key={step.id} className={`chip ${step.reached ? '-rotate-3 border-ochre text-ochre' : ''}`}>
            {formatDuration(step.minutes)}
            {step.reached && <span className="sr-only">, débloqué</span>}
          </li>
        ))}
        <li>
          <AddDialog buttonLabel="Ajouter" ariaLabel="Ajouter un palier" title="Nouveau palier de solitude"
            inputLabel="Durée en minutes" inputType="number" onAdd={(minutes) => addStep.mutate(Number(minutes))} />
        </li>
      </ul>
      <MutationError visible={addStep.isError} />
    </section>
  );
}
