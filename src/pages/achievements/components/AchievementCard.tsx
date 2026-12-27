import { IconCheck, IconLock } from '@tabler/icons-react';
import { describeAchievement, getAchievementIcon, getAchievementTitle } from '@/shared/achievements';
import { ProgressBar } from '@/shared/components/ui/ProgressBar';
import type { Achievement, AchievementStatus } from '@/api/achievement/types';

const statusClasses: Record<AchievementStatus, string> = {
  UNLOCKED: 'bg-unlocked border-ochre',
  IN_PROGRESS: 'border-2 border-dashed border-ochre bg-milk',
  NOT_STARTED: 'border-sand bg-milk',
  LOCKED: 'border-sand bg-milk',
};

export function AchievementCard({ achievement }: { achievement: Achievement }) {
  const Icon = getAchievementIcon(achievement);
  const title = getAchievementTitle(achievement);
  return (
    <li className={`flex items-center gap-3 rounded-2xl border px-3.5 py-3 ${statusClasses[achievement.status]}`}>
      <Icon aria-hidden className="shrink-0 text-ochre" />
      <div className="min-w-0 flex-1">
        <div className="font-extrabold">{title}</div>
        <div className="text-[13px]">{describeAchievement(achievement)}</div>
        {achievement.status === 'IN_PROGRESS' && (
          <div className="mt-1.5">
            <ProgressBar label={title} value={achievement.progressPercent} />
          </div>
        )}
      </div>
      {achievement.status === 'UNLOCKED' && <IconCheck aria-label="Débloqué" className="text-ochre" />}
      {(achievement.status === 'LOCKED' || achievement.status === 'NOT_STARTED') && (
        <IconLock aria-label="Verrouillé" className="text-ochre" />
      )}
    </li>
  );
}
