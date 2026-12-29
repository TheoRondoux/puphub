import { IconLock, IconTrophy } from '@tabler/icons-react';
import type { Achievement } from '@/api/achievement/types';
import { getAchievementKey } from '@/shared/achievements';

/** The trophy earned once every other stamp is. */
export function FinalTrophy({ achievements }: { achievements: Achievement[] }) {
  const others = achievements.filter((achievement) => achievement.category !== 'FINAL');
  const won = others.filter((achievement) => achievement.status === 'UNLOCKED').length;
  const isWon = achievements.some((item) => item.category === 'FINAL' && item.status === 'UNLOCKED');

  return (
    <section aria-label="Trophée final" className="hero">
      <span className="hero-seal">
        <IconTrophy size={52} aria-hidden />
        {!isWon && (
          <span className="absolute -right-1.5 -bottom-0.5 grid size-9 place-items-center rounded-full border-2 border-cream bg-ink text-cream">
            <IconLock size={18} aria-hidden />
          </span>
        )}
      </span>
      <span className="mt-4 text-sm font-bold">Le trophée final</span>
      <span className="text-[32px] leading-tight font-extrabold">Chiot parfait</span>
      <span className="mt-1.5 text-sm">
        {isWon ? 'Débloqué, bravo à vous deux !' : `Encore ${others.length - won} tampons pour le débloquer`}
      </span>
      <span className="hero-steps" role="img" aria-label={`${won} tampons sur ${others.length}`}>
        {others.map((achievement, index) => (
          <i key={getAchievementKey(achievement)} className={index < won ? 'on' : ''} />
        ))}
      </span>
    </section>
  );
}
