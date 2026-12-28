import { PageLayout } from '@/layouts/PageLayout';
import { ProfileSection } from '@/pages/profile/components/ProfileSection';
import { GoalsSection } from '@/shared/components/sections/GoalsSection';
import { RemindersSection } from '@/shared/components/sections/RemindersSection';
import { Card } from '@/shared/components/ui/Card';
import { SectionTitle } from '@/shared/components/ui/SectionTitle';
import { useIsDesktop } from '@/shared/lib/useMediaQuery';

/** Phones show the profile alone; large screens gather the whole configuration. */
export function ProfilePage() {
  const isDesktop = useIsDesktop();

  if (!isDesktop) {
    return (
      <PageLayout title="Profil du chiot" subtitle="Configuration de votre compte">
        <ProfileSection />
      </PageLayout>
    );
  }

  return (
    <PageLayout title="Configuration">
      <div className="grid items-start gap-4 xl:grid-cols-3">
        <Card>
          <SectionTitle>Profil du chiot</SectionTitle>
          <ProfileSection />
        </Card>
        <Card>
          <SectionTitle>Rappels</SectionTitle>
          <RemindersSection />
        </Card>
        <Card>
          <SectionTitle>Objectifs</SectionTitle>
          <GoalsSection />
        </Card>
      </div>
    </PageLayout>
  );
}
