import { IconCheck, IconClock, IconHome, IconLock, IconMoon, IconPaw, IconSun, IconTrophy, IconWalk } from '@tabler/icons-react';
import type { Achievement, AchievementIcon } from '../api/types';
import { formatShortDate } from '../lib/format';
import { ProgressBar } from './ui';

const icons: Record<AchievementIcon, typeof IconPaw> = {
  MOON: IconMoon,
  SUN: IconSun,
  CLOCK: IconClock,
  PAW: IconPaw,
  WALK: IconWalk,
  HOME: IconHome,
  TROPHY: IconTrophy,
};

const statusClasses = {
  UNLOCKED: 'bg-unlocked border-ochre',
  IN_PROGRESS: 'border-2 border-dashed border-ochre bg-milk',
  LOCKED: 'border-sand bg-milk',
};

export function describeAchievement({ status, progress, unlockedOn, description }: Achievement) {
  if (status === 'UNLOCKED') return unlockedOn ? `Débloqué le ${formatShortDate(unlockedOn)}` : 'Débloqué';
  if (status === 'IN_PROGRESS') return `En cours · ${progress} %`;
  return description;
}

export function AchievementCard({ achievement }: { achievement: Achievement }) {
  const Icon = icons[achievement.icon];
  return (
    <li className={`flex items-center gap-3 rounded-2xl border px-3.5 py-3 ${statusClasses[achievement.status]}`}>
      <Icon aria-hidden className="shrink-0 text-ochre" />
      <div className="min-w-0 flex-1">
        <div className="font-extrabold">{achievement.title}</div>
        <div className="text-[13px]">{describeAchievement(achievement)}</div>
        {achievement.status === 'IN_PROGRESS' && (
          <div className="mt-1.5">
            <ProgressBar label={achievement.title} value={achievement.progress} />
          </div>
        )}
      </div>
      {achievement.status === 'UNLOCKED' && <IconCheck aria-label="Débloqué" className="text-ochre" />}
      {achievement.status === 'LOCKED' && <IconLock aria-label="Verrouillé" className="text-ochre" />}
    </li>
  );
}
