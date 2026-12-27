import { IconBellRinging } from '@tabler/icons-react';
import { Link } from 'react-router';
import { Card } from '@/shared/components/ui/Card';
import { SectionTitle } from '@/shared/components/ui/SectionTitle';
import { getStepTitle, stepIcons } from '@/shared/dayStep';
import type { DayStep } from '@/api/day/types';

export function TodayReminders({ steps }: { steps: DayStep[] }) {
  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SectionTitle icon={IconBellRinging}>Rappels du jour</SectionTitle>
        <span className="flex gap-4 text-sm font-bold text-ochre underline">
          <Link to="/day">Modifier ma journée</Link>
          <Link to="/profile">Gérer les rappels</Link>
        </span>
      </div>
      {steps.length === 0 ? (
        <p>Plus rien de prévu aujourd'hui.</p>
      ) : (
        <ul className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          {steps.map((step) => {
            const StepIcon = stepIcons[step.category];
            return (
              <li key={step.id} className="flex items-center gap-2.5 rounded-2xl bg-sand px-3.5 py-3">
                <StepIcon size={20} aria-hidden className="shrink-0 text-ochre" />
                <div>
                  <div className="font-extrabold">{step.plannedTime}</div>
                  <div className="text-[13px]">{getStepTitle(step)}</div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
