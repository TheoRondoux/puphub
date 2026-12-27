import { IconBellRinging, IconClock, IconDogBowl, IconMoon, IconWalk } from '@tabler/icons-react';
import { useReminders, useUpdateReminders } from '@/api/reminderSettings/queries';
import { AddDialog } from '@/shared/components/ui/AddDialog';
import { Loading, MutationError, QueryError } from '@/shared/components/ui/Feedback';
import { Tag } from '@/shared/components/ui/Tag';
import { Toggle } from '@/shared/components/ui/Toggle';
import type { ReminderSettings } from '@/api/reminderSettings/types';

type ToggleKey = 'walkReminderEnabled' | 'mealReminderEnabled' | 'solitudeReminderEnabled' | 'quietHoursEnabled';

function describeReminders(settings: ReminderSettings) {
  return [
    { key: 'walkReminderEnabled', Icon: IconBellRinging, title: 'Rappels de sortie', detail: `${settings.walkReminderMinutesBefore} min avant chaque sortie` },
    { key: 'mealReminderEnabled', Icon: IconDogBowl, title: 'Repas', detail: settings.mealTimes.join(' · ') },
    { key: 'solitudeReminderEnabled', Icon: IconClock, title: 'Séance de solitude', detail: `Tous les jours à ${settings.solitudeTime}` },
    { key: 'quietHoursEnabled', Icon: IconMoon, title: 'Silence la nuit', detail: `De ${settings.quietStart} à ${settings.quietEnd}` },
  ] satisfies { key: ToggleKey; Icon: typeof IconMoon; title: string; detail: string }[];
}

export function RemindersSection() {
  const { data: settings, isError } = useReminders();
  const updateReminders = useUpdateReminders();
  if (isError) return <QueryError />;
  if (!settings) return <Loading />;

  const save = (changes: Partial<ReminderSettings>) => updateReminders.mutate({ ...settings, ...changes });

  return (
    <section aria-label="Rappels" className="flex flex-col gap-2.5">
      <h3 className="flex items-center gap-2 text-[17px] font-extrabold">
        <IconWalk size={20} aria-hidden className="text-ochre" />
        Sorties
      </h3>
      <div className="flex flex-wrap gap-2">
        {settings.walkTimes.map((time) => (
          <Tag key={time}>{time}</Tag>
        ))}
        <AddDialog
          buttonLabel="Ajouter"
          title="Nouvelle heure de sortie"
          inputLabel="Heure de sortie"
          inputType="time"
          onAdd={(time) => {
            if (!settings.walkTimes.includes(time)) save({ walkTimes: [...settings.walkTimes, time].sort() });
          }}
        />
      </div>
      <ul className="flex flex-col gap-2.5">
        {describeReminders(settings).map(({ key, Icon, title, detail }) => (
          <li key={key} className="flex items-center gap-3 rounded-2xl border border-caramel bg-milk px-3.5 py-3">
            <Icon aria-hidden className="shrink-0 text-ochre" />
            <div className="min-w-0 flex-1">
              <div className="font-extrabold">{title}</div>
              <div className="text-[13px]">{detail}</div>
            </div>
            <Toggle label={title} checked={settings[key]} onChange={(checked) => save({ [key]: checked })} />
          </li>
        ))}
      </ul>
      <MutationError visible={updateReminders.isError} />
    </section>
  );
}
