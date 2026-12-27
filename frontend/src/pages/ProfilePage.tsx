import { GoalsSection } from '../components/sections/GoalsSection';
import { ProfileSection } from '../components/sections/ProfileSection';
import { RemindersSection } from '../components/sections/RemindersSection';
import { PageHeader } from '../components/ui';
import { useIsDesktop } from '../lib/useMediaQuery';

/** Phones show the profile alone; large screens gather the whole configuration. */
export function ProfilePage() {
  const isDesktop = useIsDesktop();

  if (!isDesktop) {
    return (
      <>
        <PageHeader title="Profil du chiot" subtitle="Configuration de votre compte" />
        <ProfileSection />
      </>
    );
  }

  return (
    <>
      <PageHeader title="Configuration" />
      <div className="grid items-start gap-4 xl:grid-cols-3">
        <div className="card flex flex-col gap-3 p-5">
          <h2 className="text-xl font-extrabold">Profil du chiot</h2>
          <ProfileSection />
        </div>
        <div className="card flex flex-col gap-3 p-5">
          <h2 className="text-xl font-extrabold">Rappels</h2>
          <RemindersSection />
        </div>
        <div className="card flex flex-col gap-3 p-5">
          <h2 className="text-xl font-extrabold">Objectifs</h2>
          <GoalsSection />
        </div>
      </div>
    </>
  );
}
