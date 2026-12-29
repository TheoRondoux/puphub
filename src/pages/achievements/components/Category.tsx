import type { Achievement, AchievementCategory } from '@/api/achievement/types';
import { Stamp } from '@/pages/achievements/components/Stamp';
import { getAchievementKey } from '@/shared/achievements';

export function Category({ title, value, achievements }: { title: string; value: AchievementCategory; achievements: Achievement[] }) {
  const shown = achievements.filter((achievement) => achievement.category === value);
  return (
    <section aria-label={title}>
      <h2 className="heading">{title}</h2>
      {shown.length === 0 && <p className="hint">Aucun tampon ici pour le moment.</p>}
      <ul className="stamps">
        {shown.map((achievement) => (
          <Stamp key={getAchievementKey(achievement)} achievement={achievement} />
        ))}
      </ul>
    </section>
  );
}
