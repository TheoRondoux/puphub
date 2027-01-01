import { IconPencil } from '@tabler/icons-react';
import { useState } from 'react';
import { usePushPreferences, usePushPublicKey, useUpdatePushPreferences } from '@/api/push/queries';
import { useReminders, useUpdateReminders } from '@/api/reminderSettings/queries';
import { DeviceNotifications } from '@/shared/components/sections/DeviceNotifications';
import { TimeChips } from '@/shared/components/sections/TimeChips';
import { EditDialog, type EditField } from '@/shared/components/ui/EditDialog';
import { Loading, MutationError, QueryError } from '@/shared/components/ui/Feedback';
import { Modal } from '@/shared/components/ui/Modal';
import { Toggle } from '@/shared/components/ui/Toggle';
import type { PushPreferences } from '@/api/push/types';
import type { ReminderSettings } from '@/api/reminderSettings/types';

/** The switches belong to the account, except the quiet hours, which belong to the puppy like every time. */
type ToggleKey = keyof PushPreferences | 'quietHoursEnabled';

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
  const publicKey = usePushPublicKey();
  const preferences = usePushPreferences();
  const updatePreferences = useUpdatePushPreferences();
  if (isError) return <QueryError />;
  if (!settings) return <Loading heading />;

  const save = (changes: Partial<ReminderSettings>) => updateReminders.mutate({ ...settings, ...changes });
  const reminders = describeReminders(settings);
  const edited = reminders.find(({ key }) => key === editedKey);

  /** The switch of a reminder, absent while its value is unknown or the server sends nothing. */
  const toggle = (key: ToggleKey, title: string) => {
    if (key === 'quietHoursEnabled') {
      return <Toggle label={title} checked={settings[key]} onChange={(checked) => save({ [key]: checked })} />;
    }
    const chosen = preferences.data;
    return chosen && (
      <Toggle label={title} checked={chosen[key]}
        onChange={(checked) => updatePreferences.mutate({ ...chosen, [key]: checked })} />
    );
  };

  return (
    <section aria-label="Rappels">
      <h2 className="heading">Sorties</h2>
      <TimeChips label="Heures de sortie" article="la" noun="sortie" times={settings.walkTimes} max={24}
        onChange={(walkTimes) => save({ walkTimes })} />
      <h2 className="heading">Notifications</h2>
      {publicKey.data === null && <p className="detail">Les notifications ne sont pas configurées sur ce serveur.</p>}
      {publicKey.data && <DeviceNotifications publicKey={publicKey.data} />}
      {(publicKey.isError || preferences.isError) && <QueryError />}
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
            {toggle(key, title)}
          </li>
        ))}
      </ul>
      <p className="detail mt-3">
        Tes choix de rappels valent pour tous tes appareils. Les horaires et le silence la nuit sont communs au carnet.
      </p>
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
