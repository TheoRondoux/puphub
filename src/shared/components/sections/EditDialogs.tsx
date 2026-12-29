import type { Exercise } from '@/api/exercise/types';
import type { Need } from '@/api/need/types';
import type { Walk } from '@/api/walk/types';
import { ExerciseForm } from '@/shared/components/forms/ExerciseForm';
import { NeedForm } from '@/shared/components/forms/NeedForm';
import { WalkForm } from '@/shared/components/forms/WalkForm';
import { Modal } from '@/shared/components/ui/Modal';

export type Edited =
  | { kind: 'need'; need: Need }
  | { kind: 'walk'; walk: Walk }
  | { kind: 'exercise'; exercise: Exercise }
  | null;

const titles = { need: 'Modifier le besoin', walk: 'Modifier la balade', exercise: "Modifier l'exercice" };

/** The dialog correcting a recorded need, walk or exercise. */
export function EditRecordDialog({ edited, onClose }: { edited: Edited; onClose: () => void }) {
  if (!edited) return null;
  return (
    <Modal title={titles[edited.kind]} onClose={onClose}>
      {(close) =>
        edited.kind === 'need' ? (
          <NeedForm need={edited.need} onSaved={() => close()} />
        ) : edited.kind === 'walk' ? (
          <WalkForm walk={edited.walk} onSaved={() => close()} />
        ) : (
          <ExerciseForm exercise={edited.exercise} onSaved={() => close()} />
        )
      }
    </Modal>
  );
}
