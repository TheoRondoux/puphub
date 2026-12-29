import type { Achievement } from '@/api/achievement/types';
import { getAchievementIcon, getAchievementTitle } from '@/shared/achievements';
import { ButtonLink, Button } from '@/shared/components/ui/Button';
import { type CloseModal } from '@/shared/components/ui/Modal';

export function SingleStamp({ achievement, close }: { achievement: Achievement; close: CloseModal }) {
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
