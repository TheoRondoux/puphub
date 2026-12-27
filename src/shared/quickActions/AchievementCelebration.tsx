import { IconTrophy } from '@tabler/icons-react';
import { useState } from 'react';
import { useAcknowledgeAchievement } from '@/api/achievement/queries';
import { useDashboard } from '@/api/dashboard/queries';
import { getAchievementKey, getAchievementTitle } from '@/shared/achievements';
import { Button, ButtonLink } from '@/shared/components/ui/Button';
import { Modal } from '@/shared/components/ui/Modal';

/** Shows, one at a time, the achievements the back end reports as not acknowledged yet. */
export function AchievementCelebration() {
  const { data: dashboard } = useDashboard();
  const acknowledge = useAcknowledgeAchievement();
  const [dismissed, setDismissed] = useState<string[]>([]);
  const achievement = dashboard?.newAchievements.find((item) => !dismissed.includes(getAchievementKey(item)));
  if (!achievement) return null;

  const key = getAchievementKey(achievement);
  const dismiss = () => {
    setDismissed((keys) => [...keys, key]);
    acknowledge.mutate(achievement);
  };

  return (
    <Modal key={key} title="Succès débloqué !" onClose={dismiss}>
      {(close) => (
        <>
          <div className="flex flex-col items-center gap-2.5 text-center">
            <div className="bg-unlocked grid size-24 place-items-center rounded-full border-2 border-ochre text-ochre">
              <IconTrophy size={44} aria-hidden />
            </div>
            <p className="text-2xl font-extrabold">{getAchievementTitle(achievement)}</p>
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
  );
}
