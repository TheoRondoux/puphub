import { IconLock, IconTrophy } from '@tabler/icons-react';
import { useAchievements } from '@/api/achievement/queries';
import type { Achievement, AchievementCategory } from '@/api/achievement/types';
import { PageHeader, PageLayout } from '@/layouts/PageLayout';
import { SplitLayout } from '@/layouts/SplitLayout';
import { Stamp } from '@/pages/achievements/components/Stamp';
import { getAchievementKey } from '@/shared/achievements';
import { ButtonLink } from '@/shared/components/ui/Button';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { Loading, QueryError, SubtitleBone } from '@/shared/components/ui/Feedback';
import { Meter } from '@/shared/components/ui/Meter';
import { useIsDesktop } from '@/shared/lib/useMediaQuery';
import { usePuppy } from '@/shared/puppy/puppyContext';

function Category({ title, value, achievements }: { title: string; value: AchievementCategory; achievements: Achievement[] }) {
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

/** The trophy earned once every other stamp is. */
function FinalTrophy({ achievements }: { achievements: Achievement[] }) {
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

export function AchievementsPage() {
  const puppy = usePuppy();
  const isDesktop = useIsDesktop();
  const { data, isError } = useAchievements();

  const title = (
    <>
      Les tampons de <em>{puppy.name}</em>
    </>
  );
  if (isError || !data) {
    return (
      <PageLayout title={title} subtitle={!isError && <SubtitleBone />}>
        {isError ? <QueryError /> : <Loading shape="stamps" heading />}
      </PageLayout>
    );
  }

  const { achievements, unlockedCount, totalCount } = data;
  if (achievements.length === 0) {
    return (
      <PageLayout title={title}>
        <EmptyState hint="Aucun tampon pour l'instant. Choisis des objectifs à atteindre.">
          <ButtonLink to="/goals">Choisir les objectifs</ButtonLink>
        </EmptyState>
      </PageLayout>
    );
  }
  const header = { title, subtitle: `${unlockedCount} tampons sur ${totalCount}` };
  const meter = <Meter label="Tampons débloqués" value={totalCount ? (unlockedCount / totalCount) * 100 : 0} />;
  const customize = (
    <ButtonLink to="/goals" variant="outline" className="mt-8">Personnaliser les objectifs</ButtonLink>
  );
  const cleanliness = <Category title="Propreté" value="CLEANLINESS" achievements={achievements} />;
  const solitude = <Category title="Solitude" value="SOLITUDE" achievements={achievements} />;
  const obedience = <Category title="Obéissance" value="OBEDIENCE" achievements={achievements} />;
  const trophy = <FinalTrophy achievements={achievements} />;

  if (!isDesktop) {
    return (
      <PageLayout {...header}>
        {meter}
        {trophy}
        {cleanliness}
        {solitude}
        {obedience}
        {customize}
      </PageLayout>
    );
  }
  return (
    <SplitLayout
      left={
        <>
          <PageHeader {...header} />
          {meter}
          {cleanliness}
          {solitude}
        </>
      }
      right={
        <>
          {trophy}
          {obedience}
          {customize}
        </>
      }
    />
  );
}
