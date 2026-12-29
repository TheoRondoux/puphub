import { IconLock } from '@tabler/icons-react';
import type { Achievement } from '@/api/achievement/types';
import { describeAchievement, getAchievementIcon, getAchievementTitle } from '@/shared/achievements';

export function Stamp({ achievement }: { achievement: Achievement }) {
  const Icon = getAchievementIcon(achievement);
  const { status } = achievement;
  const state = status === 'UNLOCKED' ? 'won' : status === 'IN_PROGRESS' ? 'current' : 'locked';

  return (
    <li className={`stamp ${state}`}>
      <span className="seal">{status === 'LOCKED' ? <IconLock size={28} aria-hidden /> : <Icon size={34} aria-hidden />}</span>
      <b>{getAchievementTitle(achievement)}</b>
      <small>{describeAchievement(achievement)}</small>
    </li>
  );
}
