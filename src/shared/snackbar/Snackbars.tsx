import { useEffect, useSyncExternalStore } from 'react';
import { getSnacks, showSnack, subscribeSnacks } from './store';
import { SnackItem } from './SnackItem';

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
