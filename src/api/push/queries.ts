import { useQuery } from '@tanstack/react-query';
import { syncDevice } from '@/shared/push/device';
import { showSnack } from '@/shared/snackbar/store';
import { api, ApiError } from '../client';
import { useApiMutation } from '../hooks';
import type { PushPreferences } from './types';

/** The push routes answer 503 when the server has no VAPID keys: read as `null`, not as a failure. */
async function unlessDisabled<T>(call: Promise<T>): Promise<T | null> {
  try {
    return await call;
  } catch (error) {
    if (error instanceof ApiError && error.status === 503) return null;
    throw error;
  }
}

export const usePushPublicKey = () =>
  useQuery({
    queryKey: ['push', 'public-key'],
    queryFn: () => unlessDisabled(api.get<{ publicKey: string }>('/push/public-key').then(({ publicKey }) => publicKey)),
    staleTime: Infinity,
  });

/** Whether this browser receives the notifications; waits for the key of the server. */
export const useDeviceState = (publicKey: string | null | undefined) =>
  useQuery({
    queryKey: ['push', 'device', publicKey],
    queryFn: () => syncDevice(publicKey!),
    enabled: !!publicKey,
  });

export const usePushPreferences = () =>
  useQuery({
    queryKey: ['push', 'preferences'],
    queryFn: () => unlessDisabled(api.get<PushPreferences>('/push/preferences')),
  });

export const useUpdatePushPreferences = () =>
  useApiMutation((preferences: PushPreferences) =>
    api.put<PushPreferences>('/push/preferences', preferences).catch((error: unknown) => {
      showSnack({ tone: 'error', text: "L'enregistrement a échoué. Réessaie." });
      throw error;
    }),
  );
