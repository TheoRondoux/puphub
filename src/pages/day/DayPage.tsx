import type { DayStep } from '@/api/day/types';
import { useState } from 'react';
import { useDay } from '@/api/day/queries';
import { PageLayout } from '@/layouts/PageLayout';
import { DayStepForm } from '@/pages/day/components/DayStepForm';
import { StepList } from '@/pages/day/components/StepList';
import { getStepTitle } from '@/shared/dayStep';
import { AddButton } from '@/shared/components/ui/AddButton';
import { Loading, QueryError } from '@/shared/components/ui/Feedback';
import { Modal } from '@/shared/components/ui/Modal';
import { ProgressBar } from '@/shared/components/ui/ProgressBar';
import { formatLongDate, toIsoDate } from '@/shared/lib/format';

/**
 * The step being edited, 'new' for the creation form, or null when nothing is open.
 * The step itself is kept so its dialog stays on screen while closing after a deletion.
 */
type Selection = DayStep | 'new' | null;

export function DayPage() {
  const today = toIsoDate(new Date());
  const { data: day, isError } = useDay(today);
  const [selection, setSelection] = useState<Selection>(null);

  if (isError) return <QueryError />;
  if (!day) return <Loading />;
  const { steps, doneCount } = day;

  const selectedStep = typeof selection === 'object' ? (selection ?? undefined) : undefined;
  const title = selectedStep ? getStepTitle(selectedStep) : 'Nouvelle étape';

  return (
    <PageLayout title="Ma journée" subtitle={formatLongDate(today)} width="narrow">
      <section aria-label="Étapes" className="flex flex-col gap-2">
        <div className="rounded-2xl bg-night px-4 py-3.5 text-cream">
          <p className="mb-2 font-extrabold">{doneCount} étapes faites sur {steps.length}</p>
          <ProgressBar label="Avancement de la journée" value={steps.length ? (doneCount / steps.length) * 100 : 0} />
        </div>
        <StepList steps={steps} selectedId={selectedStep?.id} onSelect={setSelection} />
        <AddButton onClick={() => setSelection('new')}>Ajouter une étape</AddButton>
      </section>
      {selection !== null && (
        <Modal title={title} onClose={() => setSelection(null)}>
          {(close) => (
            <DayStepForm key={selectedStep?.id ?? 'new'} step={selectedStep} date={today} onDone={() => close()} />
          )}
        </Modal>
      )}
    </PageLayout>
  );
}
