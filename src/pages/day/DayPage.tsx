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

/** A step id, 'new' for the creation form, or null when nothing is open. */
type Selection = number | 'new' | null;

export function DayPage() {
  const today = toIsoDate(new Date());
  const { data: steps, isError } = useDaySteps(today);
  const isDesktop = useIsDesktop();
  const [selection, setSelection] = useState<Selection>(null);

  if (isError) return <QueryError />;
  if (!steps) return <Loading />;

  const selectedStep = steps.find((step) => step.id === selection);
  const doneCount = steps.filter((step) => step.status === 'DONE').length;
  const close = () => setSelection(null);
  const title = selectedStep ? selectedStep.title : 'Nouvelle étape';
  const form = (selectedStep || selection === 'new') && (
    <DayStepForm key={selection} step={selectedStep} onDone={close} />
  );

  return (
    <PageLayout title="Ma journée" subtitle={formatLongDate(today)}>
      <div className="grid items-start gap-6 lg:grid-cols-[1.3fr_1fr]">
        <section aria-label="Étapes" className="flex flex-col gap-2">
          <div className="rounded-2xl bg-night px-4 py-3.5 text-cream">
            <p className="mb-2 font-extrabold">{doneCount} étapes faites sur {steps.length}</p>
            <ProgressBar label="Avancement de la journée" value={steps.length ? (doneCount / steps.length) * 100 : 0} />
          </div>
          <StepList steps={steps} selectedId={selectedStep?.id} onSelect={(step) => setSelection(step.id)} />
          <AddButton onClick={() => setSelection('new')}>Ajouter une étape</AddButton>
        </section>
        {form && isDesktop && (
          <section aria-label={title} className="card sticky top-6 flex flex-col gap-3 p-5">
            <h2 className="text-xl font-extrabold">{title}</h2>
            {form}
          </section>
        )}
      </div>
      {form && !isDesktop && (
        <Modal title={title} onClose={close}>
          {form}
        </Modal>
      )}
    </PageLayout>
  );
}
