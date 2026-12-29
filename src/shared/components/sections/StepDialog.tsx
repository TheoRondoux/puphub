import type { DayStep } from '@/api/day/types';
import { DayStepForm } from '@/shared/components/forms/DayStepForm';
import { Modal } from '@/shared/components/ui/Modal';
import { getStepTitle } from '@/shared/dayStep';

/**
 * The step being edited, 'new' for the creation form, or null when nothing is open.
 * The step itself is kept so its dialog stays on screen while closing after a deletion.
 */
export type StepSelection = DayStep | 'new' | null;

export function StepDialog({ selection, date, onClose }: { selection: StepSelection; date: string; onClose: () => void }) {
  if (selection === null) return null;
  const step = selection === 'new' ? undefined : selection;
  return (
    <Modal title={step ? getStepTitle(step) : 'Nouvelle étape'} onClose={onClose}>
      {(close) => <DayStepForm key={step?.id ?? 'new'} step={step} date={date} onDone={() => close()} />}
    </Modal>
  );
}
