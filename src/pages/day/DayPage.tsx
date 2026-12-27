import type { DayStep } from '@/api/types';
import { useState } from 'react';
import { useDaySteps } from '@/api/queries';
import { PageLayout } from '@/layouts/PageLayout';
import { DayStepForm } from '@/pages/day/components/DayStepForm';
import { StepList } from '@/pages/day/components/StepList';
import { AddButton } from '@/shared/components/ui/AddButton';
import { Loading, QueryError } from '@/shared/components/ui/Feedback';
import { Modal } from '@/shared/components/ui/Modal';
import { ProgressBar } from '@/shared/components/ui/ProgressBar';
import { formatLongDate, toIsoDate } from '@/shared/lib/format';
import { useIsDesktop } from '@/shared/lib/useMediaQuery';

/**
 * The step being edited, 'new' for the creation form, or null when nothing is open.
 * The step itself is kept so its dialog stays on screen while closing after a deletion.
 */
type Selection = DayStep | 'new' | null;

export function DayPage() {
  const today = toIsoDate(new Date());
  const { data: steps, isError } = useDaySteps(today);
  const isDesktop = useIsDesktop();
  const [selection, setSelection] = useState<Selection>(null);

  if (isError) return <QueryError />;
  if (!steps) return <Loading />;

  const selectedStep = typeof selection === 'object' ? (selection ?? undefined) : undefined;
  const doneCount = steps.filter((step) => step.status === 'DONE').length;
  const close = () => setSelection(null);
  const title = selectedStep ? selectedStep.title : 'Nouvelle étape';
  const isOpen = selection !== null;
  const renderForm = (onDone: () => void) => (
    <DayStepForm key={selectedStep?.id ?? 'new'} step={selectedStep} onDone={onDone} />
  );

  return (
    <PageLayout title="Ma journée" subtitle={formatLongDate(today)}>
      <div className="grid items-start gap-6 lg:grid-cols-[1.3fr_1fr]">
        <section aria-label="Étapes" className="flex flex-col gap-2">
          <div className="rounded-2xl bg-night px-4 py-3.5 text-cream">
            <p className="mb-2 font-extrabold">{doneCount} étapes faites sur {steps.length}</p>
            <ProgressBar label="Avancement de la journée" value={steps.length ? (doneCount / steps.length) * 100 : 0} />
          </div>
          <StepList steps={steps} selectedId={selectedStep?.id} onSelect={setSelection} />
          <AddButton onClick={() => setSelection('new')}>Ajouter une étape</AddButton>
        </section>
        {isOpen && isDesktop && (
          <section aria-label={title} className="card sticky top-6 flex flex-col gap-3 p-5">
            <h2 className="text-xl font-extrabold">{title}</h2>
            {renderForm(close)}
          </section>
        )}
      </div>
      {isOpen && !isDesktop && (
        <Modal title={title} onClose={close}>
          {(closeModal) => renderForm(() => closeModal())}
        </Modal>
      )}
    </PageLayout>
  );
}
