import { usePushPreferences, useUpdatePushPreferences } from '@/api/push/queries';
import { useReminders } from '@/api/reminderSettings/queries';
import { Toggle } from '@/shared/components/ui/Toggle';
import { toTime } from '@/shared/lib/format';

export function NextOuting() {
  const { data: settings } = useReminders();
  const { data: preferences } = usePushPreferences();
  const update = useUpdatePushPreferences();
  if (!settings || settings.walkTimes.length === 0) return null;
  const later = settings.walkTimes.find((time) => time > toTime(new Date()));
  const label = `${later ? "Aujourd'hui" : 'Demain'} à ${later ?? settings.walkTimes[0]}`;

  return (
    <>
      <h2 className="heading">Prochaine sortie</h2>
      <div className="line">
        <div className="flex-1">
          <b className="block">{label}</b>
          <span className="detail">Me prévenir {settings.walkReminderMinutesBefore} min avant</span>
        </div>
        {preferences && (
          <Toggle label="Rappels de sortie" checked={preferences.walkReminderEnabled}
            onChange={(walkReminderEnabled) => update.mutate({ ...preferences, walkReminderEnabled })} />
        )}
      </div>
    </>
  );
}
