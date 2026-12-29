import { PageLayout } from '@/layouts/PageLayout';
import { RemindersSection } from '@/shared/components/sections/RemindersSection';
import { ButtonLink } from '@/shared/components/ui/Button';

export function RemindersPage() {
  return (
    <PageLayout title="Les rappels" subtitle="Sorties, repas et exercices">
      <RemindersSection />
      <ButtonLink to="/" variant="outline" className="mt-8">Retour au carnet</ButtonLink>
    </PageLayout>
  );
}
