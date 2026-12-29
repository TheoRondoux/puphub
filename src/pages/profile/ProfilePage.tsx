import { PageHeader, PageLayout } from '@/layouts/PageLayout';
import { SplitLayout } from '@/layouts/SplitLayout';
import { DeletePuppy } from '@/pages/profile/components/DeletePuppy';
import { ProfileSection } from '@/pages/profile/components/ProfileSection';
import { Sharing } from '@/pages/profile/components/Sharing';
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
  const isOwner = puppy.role === 'OWNER';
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
        <Sharing />
        <div className="mt-7 flex flex-col gap-3">
          {links.map(({ to, label }) => (
            <ButtonLink key={to} to={to} variant="outline">{label}</ButtonLink>
          ))}
        </div>
        {isOwner && <DeletePuppy />}
      </PageLayout>
    );
  }

  return (
    <SplitLayout
      left={
        <>
          <PageHeader {...header} />
          <ProfileSection />
          <Sharing />
          {isOwner && <DeletePuppy />}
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
