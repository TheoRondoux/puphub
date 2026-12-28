import { PageLayout } from '@/layouts/PageLayout';
import { RemindersSection } from '@/shared/components/sections/RemindersSection';

export function RemindersPage() {
  return (
    <PageLayout title="Rappels" subtitle="Sorties, repas et exercices" width="narrow">
      <RemindersSection />
    </PageLayout>
  );
}
