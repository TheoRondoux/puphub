import { PageLayout } from '@/layouts/PageLayout';
import { GoalsSection } from '@/shared/components/sections/GoalsSection';

export function GoalsPage() {
  return (
    <PageLayout title="Exercices et succès" subtitle="Personnaliser les objectifs" width="narrow">
      <GoalsSection />
    </PageLayout>
  );
}
