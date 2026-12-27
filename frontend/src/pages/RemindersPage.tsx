import { RemindersSection } from '../components/sections/RemindersSection';
import { PageHeader } from '../components/ui';

export function RemindersPage() {
  return (
    <div className="max-w-xl">
      <PageHeader title="Rappels" subtitle="Sorties, repas et exercices" />
      <RemindersSection />
    </div>
  );
}
