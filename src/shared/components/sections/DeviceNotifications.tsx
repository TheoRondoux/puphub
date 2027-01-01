import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useDeviceState } from '@/api/push/queries';
import { QueryError } from '@/shared/components/ui/Feedback';
import { Toggle } from '@/shared/components/ui/Toggle';
import { activationErrorText, disableDevice, enableDevice, type DeviceState } from '@/shared/push/device';
import { showSnack } from '@/shared/snackbar/store';

const details: Record<DeviceState, string> = {
  on: 'Cet appareil reçoit tes rappels',
  off: 'Cet appareil ne reçoit rien',
  denied: 'Bloquées : autorise-les dans les réglages du navigateur',
  unsupported: "Non disponibles ici. Sur iPhone, ajoute d'abord PupHub à l'écran d'accueil.",
};

/** Turns the notifications on or off for the browser in hand. */
export function DeviceNotifications({ publicKey }: { publicKey: string }) {
  const queryClient = useQueryClient();
  const { data: state, isError } = useDeviceState(publicKey);
  const change = useMutation({
    mutationFn: (enabled: boolean) => (enabled ? enableDevice(publicKey) : disableDevice()),
    onError: (error) => showSnack({ tone: 'error', text: activationErrorText(error) }),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['push', 'device'] }),
  });

  if (isError) return <QueryError />;
  if (!state) return null;

  return (
    <div className="line">
      <div className="min-w-0 flex-1">
        <b className="block">Sur cet appareil</b>
        <span className="detail">{change.isPending ? 'Un instant…' : details[state]}</span>
      </div>
      {(state === 'on' || state === 'off') && (
        <Toggle label="Notifications sur cet appareil" checked={state === 'on'} disabled={change.isPending}
          onChange={change.mutate} />
      )}
    </div>
  );
}
