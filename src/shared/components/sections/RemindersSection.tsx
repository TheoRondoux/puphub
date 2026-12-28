import { IconBell, IconBellRinging, IconClock, IconDogBowl, IconMoon, IconPencil, IconWalk } from '@tabler/icons-react';
import { useState } from 'react';
import { useReminders, useUpdateReminders } from '@/api/reminderSettings/queries';
import { TimeChips } from '@/shared/components/sections/TimeChips';
import { EditDialog, type EditField } from '@/shared/components/ui/EditDialog';
import { Loading, MutationError, QueryError } from '@/shared/components/ui/Feedback';
import { Toggle } from '@/shared/components/ui/Toggle';
import type { ReminderSettings } from '@/api/reminderSettings/types';

type ToggleKey = 'walkReminderEnabled' | 'mealReminderEnabled' | 'solitudeReminderEnabled' | 'quietHoursEnabled';

interface Reminder {
  key: ToggleKey;
  Icon: typeof IconMoon;
  title: string;
  detail: string;
  /** What the pencil button opens; absent when there is nothing to set here. */
  edit?: { fields: EditField[]; toChanges: (values: Record<string, string>) => Partial<ReminderSettings> };
}

function describeReminders(settings: ReminderSettings): Reminder[] {
  return [
    {
      key: 'walkReminderEnabled',
      Icon: IconBellRinging,
      title: 'Rappels de sortie',
      detail: `${settings.walkReminderMinutesBefore} min avant chaque sortie`,
      edit: {
        fields: [
          { name: 'minutes', label: 'Minutes avant la sortie', type: 'number', min: 0, max: 120, defaultValue: settings.walkReminderMinutesBefore },
        ],
        toChanges: ({ minutes }) => ({ walkReminderMinutesBefore: Number(minutes) }),
      },
    },
    { key: 'mealReminderEnabled', Icon: IconDogBowl, title: 'Repas', detail: 'À chaque heure de repas' },
    {
      key: 'solitudeReminderEnabled',
      Icon: IconClock,
      title: 'Séance de solitude',
      detail: `Tous les jours à ${settings.solitudeTime}`,
      edit: {
        fields: [{ name: 'solitudeTime', label: 'Heure de la séance', type: 'time', defaultValue: settings.solitudeTime }],
        toChanges: (values) => values,
      },
    },
    {
      key: 'quietHoursEnabled',
      Icon: IconMoon,
      title: 'Silence la nuit',
      detail: `De ${settings.quietStart} à ${settings.quietEnd}`,
      edit: {
        fields: [
          { name: 'quietStart', label: 'Début', type: 'time', defaultValue: settings.quietStart },
          { name: 'quietEnd', label: 'Fin', type: 'time', defaultValue: settings.quietEnd },
        ],
        toChanges: (values) => values,
      },
    },
  ];
}

export function RemindersSection() {
  const { data: settings, isError } = useReminders();
  const updateReminders = useUpdateReminders();
  const [editedKey, setEditedKey] = useState<ToggleKey | null>(null);
  if (isError) return <QueryError />;
  if (!settings) return <Loading />;

  const save = (changes: Partial<ReminderSettings>) => updateReminders.mutate({ ...settings, ...changes });
  const reminders = describeReminders(settings);
  const edited = reminders.find(({ key }) => key === editedKey);

  return (
    <section aria-label="Rappels" className="flex flex-col gap-2.5">
      <h3 className="flex items-center gap-2 text-[17px] font-extrabold">
        <IconWalk size={20} aria-hidden className="text-ink" />
        Sorties
      </h3>
      <TimeChips label="Heures de sortie" article="la" noun="sortie" times={settings.walkTimes} max={24}
        onChange={(walkTimes) => save({ walkTimes })} />
      <h3 className="flex items-center gap-2 text-[17px] font-extrabold">
        <IconDogBowl size={20} aria-hidden className="text-ink" />
        Repas
      </h3>
      <TimeChips label="Heures de repas" article="le" noun="repas" times={settings.mealTimes} max={12}
        onChange={(mealTimes) => save({ mealTimes })} />
      <h3 className="flex items-center gap-2 text-[17px] font-extrabold">
        <IconBell size={20} aria-hidden className="text-ink" />
        Notifications
      </h3>
      <ul className="flex flex-col gap-2.5">
        {reminders.map(({ key, Icon, title, detail, edit }) => (
          <li key={key} className="flex items-center gap-3 rounded-2xl border border-caramel bg-milk px-3.5 py-3">
            <Icon aria-hidden className="shrink-0 text-ink" />
            <div className="min-w-0 flex-1">
              <div className="font-extrabold">{title}</div>
              <div className="text-[13px]">{detail}</div>
            </div>
            {edit && (
              <button type="button" aria-label={`Modifier : ${title}`} onClick={() => setEditedKey(key)}
                className="grid size-11 shrink-0 place-items-center">
                <IconPencil size={20} aria-hidden />
              </button>
            )}
            <Toggle label={title} checked={settings[key]} onChange={(checked) => save({ [key]: checked })} />
          </li>
        ))}
      </ul>
      {edited?.edit && (
        <EditDialog
          title={edited.title}
          fields={edited.edit.fields}
          onSave={(values) => save(edited.edit!.toChanges(values))}
          onClose={() => setEditedKey(null)}
        />
      )}
      <MutationError visible={updateReminders.isError} />
    </section>
  );
}
