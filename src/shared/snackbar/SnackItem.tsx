import { IconAlertCircle, IconAlertTriangle, IconCheck, IconInfoCircle, IconX } from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import { dismissSnack, type Snack } from './store';

const icons = { success: IconCheck, info: IconInfoCircle, warning: IconAlertTriangle, error: IconAlertCircle };
/** Errors and warnings stay until they are closed. */
const DURATION = { success: 4000, info: 4000, warning: null, error: null };

export function SnackItem({ snack }: { snack: Snack }) {
  const { id, tone, text, action } = snack;
  const ToneIcon = icons[tone];
  // A closed message slides out before it is removed.
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    const duration = DURATION[tone];
    if (duration === null) return;
    const timer = setTimeout(() => setIsLeaving(true), duration);
    return () => clearTimeout(timer);
  }, [tone]);

  return (
    <div
      role={tone === 'error' || tone === 'warning' ? 'alert' : 'status'}
      className={`snack snack-${tone} pointer-events-auto ${isLeaving ? 'snack-leave' : 'snack-enter'}`}
      onAnimationEnd={() => {
        if (isLeaving) dismissSnack(id);
      }}
    >
      <ToneIcon size={22} aria-hidden />
      <span>{text}</span>
      {action && (
        <button
          type="button"
          className="min-h-11 px-2 font-extrabold underline"
          onClick={() => {
            setIsLeaving(true);
            action.run();
          }}
        >
          {action.label}
        </button>
      )}
      <button type="button" aria-label="Fermer le message" className="icon-button" onClick={() => setIsLeaving(true)}>
        <IconX size={18} aria-hidden />
      </button>
    </div>
  );
}
