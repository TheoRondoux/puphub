import { PageHeader, PageLayout } from '@/layouts/PageLayout';
import { SplitLayout } from '@/layouts/SplitLayout';
import { CleanlinessGoals } from '@/shared/components/sections/CleanlinessGoals';
import { CommandGoals } from '@/shared/components/sections/CommandGoals';
import { SolitudeGoals } from '@/shared/components/sections/SolitudeGoals';
import { useIsDesktop } from '@/shared/lib/useMediaQuery';
import { usePuppy } from '@/shared/puppy/puppyContext';


export function GoalsPage() {
  const puppy = usePuppy();
  const header = { title: 'Les objectifs', subtitle: `Ce que ${puppy.name} apprend` };
  if (!useIsDesktop()) {
    return (
      <PageLayout {...header}>
        <CommandGoals />
        <SolitudeGoals />
        <CleanlinessGoals />
      </PageLayout>
    );
  }
  return (
    <SplitLayout
      left={
        <>
          <PageHeader {...header} />
          <CommandGoals />
          <SolitudeGoals />
        </>
      }
      right={<CleanlinessGoals />}
    />
  );
}
