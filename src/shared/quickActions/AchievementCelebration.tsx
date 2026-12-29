import { useState } from 'react';
import { useAcknowledgeAchievement, useAchievements } from '@/api/achievement/queries';
import { useDashboard } from '@/api/dashboard/queries';
import type { Achievement } from '@/api/achievement/types';
import { getAchievementIcon, getAchievementKey, getAchievementTitle } from '@/shared/achievements';
import { ButtonLink, Button } from '@/shared/components/ui/Button';
import { Modal, type CloseModal } from '@/shared/components/ui/Modal';
import { usePuppy } from '@/shared/puppy/puppyContext';

/** The final trophy recalls every stamp that led to it. */
function PerfectPuppy({ close }: { close: CloseModal }) {
  const puppy = usePuppy();
  const { data } = useAchievements();
  const others = data?.achievements.filter((item) => item.category !== 'FINAL') ?? [];

  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <p>{puppy.name} a gagné ses {others.length} tampons : propreté, solitude et obéissance. Bravo à vous deux !</p>
      <ul className="grid w-full grid-cols-5 gap-y-4">
        {others.map((item) => {
          const Icon = getAchievementIcon(item);
          return (
            <li key={getAchievementKey(item)} className="flex flex-col items-center gap-1 text-[11px] font-bold">
              <span className="grid size-11 -rotate-6 place-items-center rounded-(--hand) bg-ochre text-cream">
                <Icon size={22} aria-hidden />
              </span>
              {getAchievementTitle(item)}
            </li>
          );
        })}
      </ul>
      <ButtonLink to="/achievements" className="w-full" onClick={() => close()}>Voir mes tampons</ButtonLink>
      <Button variant="outline" className="w-full" onClick={() => close()}>Retour au carnet</Button>
    </div>
  );
}

function SingleStamp({ achievement, close }: { achievement: Achievement; close: CloseModal }) {
  const Icon = getAchievementIcon(achievement);
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <span className="stamp won">
        <span className="seal">
          <Icon size={34} aria-hidden />
        </span>
      </span>
      <p className="text-lg">
        <b className="block text-2xl">{getAchievementTitle(achievement)}</b>
        Bravo, un nouveau palier est franchi.
      </p>
      <ButtonLink to="/achievements" className="w-full" onClick={() => close()}>Voir mes tampons</ButtonLink>
      <Button variant="outline" className="w-full" onClick={() => close()}>Plus tard</Button>
    </div>
  );
}

/** Shows, one at a time, the achievements the back end reports as not acknowledged yet. */
export function AchievementCelebration() {
  const { data: dashboard } = useDashboard();
  const acknowledge = useAcknowledgeAchievement();
  const [dismissed, setDismissed] = useState<string[]>([]);
  const achievement = dashboard?.newAchievements.find((item) => !dismissed.includes(getAchievementKey(item)));
  if (!achievement) return null;

  const key = getAchievementKey(achievement);
  const isFinal = achievement.code === 'PERFECT_PUPPY';
  const dismiss = () => {
    setDismissed((keys) => [...keys, key]);
    acknowledge.mutate(achievement);
  };

  return (
    <Modal key={key} title={isFinal ? 'Chiot parfait' : 'Tampon débloqué !'} onClose={dismiss}>
      {(close) => (isFinal ? <PerfectPuppy close={close} /> : <SingleStamp achievement={achievement} close={close} />)}
    </Modal>
  );
}
