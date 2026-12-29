import type { Dashboard } from '@/api/dashboard/types';
import { PageHeader } from '@/layouts/PageLayout';
import { formatLongDate } from '@/shared/lib/format';

export function HomeHeader({ dashboard }: { dashboard: Dashboard }) {
  const { name, age, arrivalDate } = dashboard.puppy;
  const moment =
    arrivalDate === dashboard.date ? 'son premier jour à la maison' : `${age.months} mois et ${age.days} jours`;
  return (
    <PageHeader
      title={
        <>
          Le carnet de <em>{name}</em>
        </>
      }
      subtitle={`${formatLongDate(dashboard.date)}, ${moment}`}
    />
  );
}
