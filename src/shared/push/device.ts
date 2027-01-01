import { api, ApiError } from '@/api/client';

/** Whether this browser receives the notifications, and if not, whether it could. */
export type DeviceState = 'on' | 'off' | 'denied' | 'unsupported';

const SUBSCRIPTIONS = '/push/subscriptions';

// On iOS, these only exist once the app is on the home screen.
const isSupported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;

const toBytes = (base64Url: string) =>
  Uint8Array.from(atob(base64Url.replace(/-/g, '+').replace(/_/g, '/')), (char) => char.charCodeAt(0));

function usesKey(subscription: PushSubscription, publicKey: string) {
  const used = subscription.options.applicationServerKey;
  return used !== null && new Uint8Array(used).join() === toBytes(publicKey).join();
}

async function currentSubscription() {
  const registration = await navigator.serviceWorker.getRegistration();
  return (await registration?.pushManager.getSubscription()) ?? null;
}

async function forget(subscription: PushSubscription) {
  try {
    await api.delete(SUBSCRIPTIONS, { endpoint: subscription.endpoint });
  } catch (error) {
    // Already gone from the server.
    if (!(error instanceof ApiError && error.status === 404)) throw error;
  }
}

/** Reads the state of the device and registers its subscription again, in case the server lost it. */
export async function syncDevice(publicKey: string): Promise<DeviceState> {
  if (!isSupported()) return 'unsupported';
  if (Notification.permission === 'denied') return 'denied';
  const subscription = await currentSubscription();
  if (!subscription || Notification.permission !== 'granted') return 'off';
  // The server changed its keys: nothing can reach this subscription any more.
  if (!usesKey(subscription, publicKey)) {
    await forget(subscription);
    await subscription.unsubscribe();
    return 'off';
  }
  await api.post(SUBSCRIPTIONS, subscription.toJSON());
  return 'on';
}

/** Why the device could not be subscribed, worded for whoever tapped the switch. */
export class ActivationError extends Error {}

export const activationErrorText = (error: Error) =>
  error instanceof ActivationError ? error.message : "L'enregistrement a échoué. Réessaie.";

/** To call straight from a tap: browsers only ask for the permission then. */
export async function enableDevice(publicKey: string) {
  if ((await Notification.requestPermission()) !== 'granted') {
    throw new ActivationError(
      "La permission n'a pas été accordée. Autorise les notifications depuis l'icône à côté de l'adresse.",
    );
  }
  let subscription: PushSubscription;
  try {
    await navigator.serviceWorker.register('/sw.js');
    const registration = await navigator.serviceWorker.ready;
    subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: toBytes(publicKey),
    });
  } catch (error) {
    console.error(error);
    throw new ActivationError(`Le navigateur n'a pas pu s'abonner (${error instanceof Error ? error.message : error}).`);
  }
  await api.post(SUBSCRIPTIONS, subscription.toJSON());
}

export async function disableDevice() {
  const subscription = await currentSubscription();
  if (!subscription) return;
  await forget(subscription);
  await subscription.unsubscribe();
}
