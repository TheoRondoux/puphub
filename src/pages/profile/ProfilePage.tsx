import { PageHeader, PageLayout } from '@/layouts/PageLayout';
import { SplitLayout } from '@/layouts/SplitLayout';
import { DeletePuppy } from '@/pages/profile/components/DeletePuppy';
import { ProfileSection } from '@/pages/profile/components/ProfileSection';
import { CommandGoals } from '@/shared/components/sections/CommandGoals';
import { RemindersSection } from '@/shared/components/sections/RemindersSection';
import { SolitudeGoals } from '@/shared/components/sections/SolitudeGoals';
import { ButtonLink } from '@/shared/components/ui/Button';
import { useIsDesktop } from '@/shared/lib/useMediaQuery';
import { usePuppy } from '@/shared/puppy/puppyContext';

const links = [
  { to: '/reminders', label: 'Rappels' },
  { to: '/goals', label: 'Objectifs' },
  { to: '/checklist', label: "Avant l'arrivée" },
];

/** Phones show the profile alone; large screens gather the whole configuration. */
export function ProfilePage() {
  const puppy = usePuppy();
  const header = {
    title: (
      <>
        À propos de <em>{puppy.name}</em>
      </>
    ),
    subtitle: 'La page de garde du carnet',
  };

  if (!useIsDesktop()) {
    return (
      <PageLayout {...header}>
        <ProfileSection />
        <div className="mt-8 flex flex-col gap-3">
          {links.map(({ to, label }) => (
            <ButtonLink key={to} to={to} variant="outline">{label}</ButtonLink>
          ))}
        </div>
        <DeletePuppy />
      </PageLayout>
    );
  }

  return (
    <SplitLayout
      left={
        <>
          <PageHeader {...header} />
          <ProfileSection />
          <DeletePuppy />
        </>
      }
      right={
        <>
          <RemindersSection />
          <CommandGoals />
          <SolitudeGoals />
        </>
      }
    />
  );
}
