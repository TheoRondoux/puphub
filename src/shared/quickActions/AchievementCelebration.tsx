import { useState } from 'react';
import { useAcknowledgeAchievement } from '@/api/achievement/queries';
import { useDashboard } from '@/api/dashboard/queries';
import { getAchievementKey } from '@/shared/achievements';
import { Modal } from '@/shared/components/ui/Modal';
import { PerfectPuppy } from '@/shared/quickActions/PerfectPuppy';
import { SingleStamp } from '@/shared/quickActions/SingleStamp';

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

  if (achievement.code === 'PERFECT_PUPPY') return <PerfectPuppy key={key} onClose={dismiss} />;

  return (
    <Modal key={key} title="Tampon débloqué !" onClose={dismiss}>
      {(close) => <SingleStamp achievement={achievement} close={close} />}
    </Modal>
  );
}
