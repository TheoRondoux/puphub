import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef } from 'react';
import { useDeviceState, usePushPublicKey } from '@/api/push/queries';
import logoMark from '@/assets/logo-mark.png';
import { Button } from '@/shared/components/ui/Button';
import { activationErrorText, enableDevice } from '@/shared/push/device';
import { LaunchScreen } from '@/shared/puppy/LaunchScreen';
import { dismissSnack, showSnack } from '@/shared/snackbar/store';

const reminders = [
  { title: 'Rappels de sortie', detail: 'Avant chaque sortie prévue' },
  { title: 'Repas', detail: "À l'heure des repas" },
  { title: 'Séance de solitude', detail: "À l'heure de l'exercice" },
];

/** The last screen before the notebook: offers the notifications on this device. */
export function Notifications({ onDone }: { onDone: () => void }) {
  const publicKey = usePushPublicKey();
  const device = useDeviceState(publicKey.data);
  const queryClient = useQueryClient();
  const enable = useMutation({
    mutationFn: enableDevice,
    // The reminders must not show what was read before the tap.
    onSuccess: (_data, key) => queryClient.setQueryData(['push', 'device', key], 'on'),
  });
  const errorSnack = useRef<number | null>(null);
  const clearError = () => {
    if (errorSnack.current !== null) dismissSnack(errorSnack.current);
  };
  // An error message stays until closed: it must not follow into the notebook.
  useEffect(() => clearError, []);

  // Nothing to ask: the server sends nothing, or this device is already on, blocked or unable to receive.
  const isPointless =
    publicKey.isError || publicKey.data === null || device.isError || (!!device.data && device.data !== 'off');
  // Once the question is on screen, only an answer leaves it.
  const isAsked = useRef(false);
  if (device.data === 'off') isAsked.current = true;

  useEffect(() => {
    if (isPointless && !isAsked.current) onDone();
  }, [isPointless]);

  const key = publicKey.data;
  if (!isAsked.current || !key) return <LaunchScreen />;

  const activate = () => {
    clearError();
    enable.mutate(key, {
      onSuccess: onDone,
      onError: (error) => {
        errorSnack.current = showSnack({ tone: 'error', text: activationErrorText(error) });
      },
    });
  };

  return (
    <main className="mx-auto grid min-h-dvh w-full max-w-5xl content-center gap-5 px-[26px] py-8 lg:grid-cols-2 lg:gap-8">
      <header className="flex flex-col items-center justify-center text-center">
        <img src={logoMark} alt="" className="size-24 -rotate-4 lg:size-36" />
        <h1 className="title mt-5">
          Activer les <em>notifications</em> ?
        </h1>
        <p className="lead max-w-xs">Sur cet appareil, pour ne rien manquer de la journée du chiot.</p>
      </header>
      <section className="mx-auto w-full max-w-md self-center">
        <h2 className="heading">Ce que tu recevras</h2>
        <ul>
          {reminders.map(({ title, detail }) => (
            <li key={title} className="line">
              <div>
                <b className="block">{title}</b>
                <span className="detail">{detail}</span>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-col gap-3.5">
          <Button onClick={activate} disabled={enable.isPending}>
            {enable.isPending ? 'Un instant…' : 'Activer les notifications'}
          </Button>
          <Button variant="outline" onClick={onDone}>Plus tard</Button>
        </div>
        <p className="detail mt-3.5">Tu pourras changer d'avis dans les rappels.</p>
      </section>
    </main>
  );
}
