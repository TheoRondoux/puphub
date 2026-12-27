import { IconTrophy } from '@tabler/icons-react';
import { useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import type { Achievement } from '../api/types';
import { ExerciseForm } from '../forms/ExerciseForm';
import { NeedForm } from '../forms/NeedForm';
import { WalkForm } from '../forms/WalkForm';
import { Modal } from './Modal';
import { QuickActionContext, type QuickAction } from './quickActionContext';

export function QuickActionProvider({ children }: { children: ReactNode }) {
  const [action, setAction] = useState<QuickAction | null>(null);
  const [achievement, setAchievement] = useState<Achievement | null>(null);
  const close = () => setAction(null);

  return (
    <QuickActionContext value={{ openAction: setAction, celebrate: setAchievement }}>
      {children}
      {action === 'need' && (
        <Modal title="Nouveau besoin" onClose={close}>
          <NeedForm onSaved={close} />
        </Modal>
      )}
      {action === 'walk' && (
        <Modal title="Nouvelle balade" onClose={close}>
          <WalkForm onSaved={close} />
        </Modal>
      )}
      {action === 'exercise' && (
        <Modal title="Nouvel exercice" onClose={close}>
          <ExerciseForm
            onSaved={(unlocked) => {
              close();
              setAchievement(unlocked);
            }}
          />
        </Modal>
      )}
      {achievement && (
        <Modal title="Succès débloqué !" onClose={() => setAchievement(null)}>
          <div className="flex flex-col items-center gap-2.5 text-center">
            <div className="bg-unlocked grid size-24 place-items-center rounded-full border-2 border-ochre text-ochre">
              <IconTrophy size={44} aria-hidden />
            </div>
            <p className="text-2xl font-extrabold">{achievement.title}</p>
            <p>Bravo, un nouveau palier est franchi.</p>
          </div>
          <Link
            to="/achievements"
            onClick={() => setAchievement(null)}
            className="bg-brand grid min-h-12 place-items-center rounded-2xl font-extrabold"
          >
            Voir mes succès
          </Link>
          <button
            type="button"
            onClick={() => setAchievement(null)}
            className="min-h-11 rounded-2xl border border-ochre font-bold text-ochre"
          >
            Plus tard
          </button>
        </Modal>
      )}
    </QuickActionContext>
  );
}
