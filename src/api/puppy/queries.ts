import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../client';
import { puppyPath, useApiMutation } from '../hooks';
import { uploadPhoto } from '../puppyPhoto/queries';
import type { Puppy, PuppyInput } from './types';

/** The puppy of the signed-in account. The back end answers 404 when there is none yet. */
export const useOwnPuppy = () =>
  useQuery({ queryKey: ['puppy'], queryFn: () => api.get<Puppy>('/puppies') });

/** Creates the puppy when `puppyId` is absent, otherwise updates it, then sends the new photo. */
export const useSavePuppy = () =>
  useApiMutation(async ({ puppyId, input, photo }: { puppyId?: number; input: PuppyInput; photo: File | null }) => {
    const puppy =
      puppyId === undefined
        ? await api.post<Puppy>('/puppies', input)
        : await api.put<Puppy>(puppyPath(puppyId), input);
    if (photo) {
      await uploadPhoto(puppy.id, photo);
    }
    return puppy;
  });

/** Erases the puppy and everything recorded about it, then starts over. */
export function useDeletePuppy() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (puppyId: number) => api.delete(puppyPath(puppyId)),
    // Reset rather than invalidate: the cached puppy must not stay on screen.
    onSuccess: () => queryClient.resetQueries(),
  });
}
