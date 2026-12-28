import { IconDroplet } from '@tabler/icons-react';
import { getTimePart } from '@/shared/lib/format';
import { Card } from '@/shared/components/ui/Card';
import { EmptyState } from '@/shared/components/ui/EmptyState';
import { SectionTitle } from '@/shared/components/ui/SectionTitle';
import type { Need } from '@/api/need/types';

export function RecentNeeds({ needs }: { needs: Need[] }) {
  return (
    <Card>
      <SectionTitle>Derniers besoins</SectionTitle>
      {needs.length === 0 && <EmptyState Icon={IconDroplet} title="Aucun besoin noté" />}
      <ul className="flex flex-col gap-3 empty:hidden">
        {needs.map((need) => (
          <li key={need.id} className="flex items-center gap-3.5 rounded-xl bg-sand p-3">
            <span className="min-w-13 font-extrabold">{getTimePart(need.occurredAt)}</span>
            <span className="min-w-12 font-bold">{need.type === 'PEE' ? 'Pipi' : 'Caca'}</span>
            <span className="flex-1">{need.outdoor ? need.location : `Accident · ${need.location ?? 'intérieur'}`}</span>
            <span className="text-sm">{need.note}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
