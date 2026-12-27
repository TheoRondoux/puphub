import { GoalsSection } from '../components/sections/GoalsSection';
import { PageHeader } from '../components/ui';

export function GoalsPage() {
  return (
    <div className="max-w-xl">
      <PageHeader title="Exercices et succès" subtitle="Personnaliser les objectifs" />
      <GoalsSection />
    </div>
  );
}
