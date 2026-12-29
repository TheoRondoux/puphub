import { IconAlertCircle, IconAlertTriangle, IconCheck, IconInfoCircle, IconX } from '@tabler/icons-react';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { dismissSnack, getSnacks, showSnack, subscribeSnacks, type Snack } from './store';

const icons = { success: IconCheck, info: IconInfoCircle, warning: IconAlertTriangle, error: IconAlertCircle };
/** Errors and warnings stay until they are closed. */
const DURATION = { success: 4000, info: 4000, warning: null, error: null };

function SnackItem({ snack }: { snack: Snack }) {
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

export function Snackbars() {
  const snacks = useSyncExternalStore(subscribeSnacks, getSnacks);

  useEffect(() => {
    const warn = () => showSnack({ tone: 'warning', text: 'Pas de connexion.' });
    window.addEventListener('offline', warn);
    return () => window.removeEventListener('offline', warn);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-4 bottom-[calc(max(env(safe-area-inset-bottom),12px)+70px)] z-20 mx-auto flex max-w-md flex-col gap-2.5 lg:right-6 lg:bottom-6 lg:left-auto lg:mx-0 lg:w-96">
      {snacks.map((snack) => (
        <SnackItem key={snack.id} snack={snack} />
      ))}
    </div>
  );
}
