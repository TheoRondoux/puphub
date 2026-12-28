import { useState, type ReactNode } from 'react';
import { ExerciseForm } from '@/shared/components/forms/ExerciseForm';
import { NeedForm } from '@/shared/components/forms/NeedForm';
import { WalkForm } from '@/shared/components/forms/WalkForm';
import { Modal } from '@/shared/components/ui/Modal';
import { AchievementCelebration } from '@/shared/quickActions/AchievementCelebration';
import { QuickActionContext, type ExerciseOptions, type QuickAction } from '@/shared/quickActions/quickActionContext';

export function QuickActionProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState<{ action: QuickAction; options?: ExerciseOptions } | null>(null);
  const closeAction = () => setCurrent(null);

  return (
    <QuickActionContext value={{ openAction: (action, options) => setCurrent({ action, options }) }}>
      {children}
      {current?.action === 'need' && (
        <Modal title="Nouveau besoin" onClose={closeAction}>
          {(close) => <NeedForm onSaved={() => close()} />}
        </Modal>
      )}
      {current?.action === 'walk' && (
        <Modal title="Nouvelle balade" onClose={closeAction}>
          {(close) => <WalkForm onSaved={() => close()} />}
        </Modal>
      )}
      {current?.action === 'exercise' && (
        <Modal title="Nouvel exercice" onClose={closeAction}>
          {(close) => (
            <ExerciseForm
              initialCommand={current.options?.command}
              commandsOnly={current.options?.commandsOnly}
              onSaved={() => close()}
            />
          )}
        </Modal>
      )}
      {/* Waits for the form dialog to be gone. */}
      {!current && <AchievementCelebration />}
    </QuickActionContext>
  );
}
