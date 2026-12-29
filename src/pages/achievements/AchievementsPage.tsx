import { useAchievements } from '@/api/achievement/queries';
import { PageHeader, PageLayout } from '@/layouts/PageLayout';
import { SplitLayout } from '@/layouts/SplitLayout';
import { ButtonLink } from '@/shared/components/ui/Button';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { Loading, QueryError, SubtitleBone } from '@/shared/components/ui/Feedback';
import { Meter } from '@/shared/components/ui/Meter';
import { useIsDesktop } from '@/shared/lib/useMediaQuery';
import { usePuppy } from '@/shared/puppy/puppyContext';
import { Category } from '@/pages/achievements/components/Category';
import { FinalTrophy } from '@/pages/achievements/components/FinalTrophy';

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
