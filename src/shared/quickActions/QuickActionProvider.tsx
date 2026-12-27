import { IconTrophy } from '@tabler/icons-react';
import { useState, type ReactNode } from 'react';
import { ExerciseForm } from '@/shared/components/forms/ExerciseForm';
import { NeedForm } from '@/shared/components/forms/NeedForm';
import { WalkForm } from '@/shared/components/forms/WalkForm';
import { ButtonLink, Button } from '@/shared/components/ui/Button';
import { Modal } from '@/shared/components/ui/Modal';
import { QuickActionContext, type QuickAction } from '@/shared/quickActions/quickActionContext';
import type { Achievement } from '@/api/types';

export function QuickActionProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState<{ action: QuickAction; command?: string } | null>(null);
  const [achievement, setAchievement] = useState<Achievement | null>(null);
  const closeAction = () => setCurrent(null);

  return (
    <QuickActionContext value={{ openAction: (action, command) => setCurrent({ action, command }) }}>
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
              initialCommand={current.command}
              onSaved={(unlocked) => close(() => setAchievement(unlocked))}
            />
          )}
        </Modal>
      )}
      {achievement && (
        <Modal title="Succès débloqué !" onClose={() => setAchievement(null)}>
          {(close) => (
            <>
              <div className="flex flex-col items-center gap-2.5 text-center">
                <div className="bg-unlocked grid size-24 place-items-center rounded-full border-2 border-ochre text-ochre">
                  <IconTrophy size={44} aria-hidden />
                </div>
                <p className="text-2xl font-extrabold">{achievement.title}</p>
                <p>Bravo, un nouveau palier est franchi.</p>
              </div>
              <ButtonLink to="/achievements" onClick={() => close()}>
                Voir mes succès
              </ButtonLink>
              <Button variant="secondary" onClick={() => close()}>
                Plus tard
              </Button>
            </>
          )}
        </Modal>
      )}
    </QuickActionContext>
  );
}
