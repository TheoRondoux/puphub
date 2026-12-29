import { IconPencil } from '@tabler/icons-react';
import { useState } from 'react';
import { useReminders, useUpdateReminders } from '@/api/reminderSettings/queries';
import { TimeChips } from '@/shared/components/sections/TimeChips';
import { EditDialog, type EditField } from '@/shared/components/ui/EditDialog';
import { Loading, MutationError, QueryError } from '@/shared/components/ui/Feedback';
import { Modal } from '@/shared/components/ui/Modal';
import { Toggle } from '@/shared/components/ui/Toggle';
import type { ReminderSettings } from '@/api/reminderSettings/types';

type ToggleKey = 'walkReminderEnabled' | 'mealReminderEnabled' | 'solitudeReminderEnabled' | 'quietHoursEnabled';

interface Reminder {
  key: ToggleKey;
  title: string;
  detail: string;
  /** What the pencil button opens; absent when there is nothing to set here. */
  edit?: { fields: EditField[]; toChanges: (values: Record<string, string>) => Partial<ReminderSettings> };
}

function describeReminders(settings: ReminderSettings): Reminder[] {
  return [
    {
      key: 'walkReminderEnabled',
      title: 'Rappels de sortie',
      detail: `${settings.walkReminderMinutesBefore} min avant chaque sortie`,
      edit: {
        fields: [
          { name: 'minutes', label: 'Minutes avant la sortie', type: 'number', min: 0, max: 120, defaultValue: settings.walkReminderMinutesBefore },
        ],
        toChanges: ({ minutes }) => ({ walkReminderMinutesBefore: Number(minutes) }),
      },
    },
    {
      key: 'mealReminderEnabled',
      title: 'Repas',
      detail: settings.mealTimes.join(', ') || 'Aucune heure de repas',
    },
    {
      key: 'solitudeReminderEnabled',
      title: 'Séance de solitude',
      detail: `Tous les jours à ${settings.solitudeTime}`,
      edit: {
        fields: [{ name: 'solitudeTime', label: 'Heure de la séance', type: 'time', defaultValue: settings.solitudeTime }],
        toChanges: (values) => values,
      },
    },
    {
      key: 'quietHoursEnabled',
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
  if (!settings) return <Loading heading />;

  const save = (changes: Partial<ReminderSettings>) => updateReminders.mutate({ ...settings, ...changes });
  const reminders = describeReminders(settings);
  const edited = reminders.find(({ key }) => key === editedKey);

  return (
    <section aria-label="Rappels">
      <h2 className="heading">Sorties</h2>
      <TimeChips label="Heures de sortie" article="la" noun="sortie" times={settings.walkTimes} max={24}
        onChange={(walkTimes) => save({ walkTimes })} />
      <h2 className="heading">Notifications</h2>
      <ul>
        {reminders.map(({ key, title, detail, edit }) => (
          <li key={key} className="line">
            <div className="min-w-0 flex-1">
              <b className="block">{title}</b>
              <span className="detail">{detail}</span>
            </div>
            {(edit || key === 'mealReminderEnabled') && (
              <button type="button" aria-label={`Modifier : ${title}`} className="icon-button"
                onClick={() => setEditedKey(key)}>
                <IconPencil size={18} aria-hidden />
              </button>
            )}
            <Toggle label={title} checked={settings[key]} onChange={(checked) => save({ [key]: checked })} />
          </li>
        ))}
      </ul>
      {editedKey === 'mealReminderEnabled' && (
        <Modal title="Repas" onClose={() => setEditedKey(null)}>
          <TimeChips label="Heures de repas" article="le" noun="repas" times={settings.mealTimes} max={12}
            onChange={(mealTimes) => save({ mealTimes })} />
        </Modal>
      )}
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
