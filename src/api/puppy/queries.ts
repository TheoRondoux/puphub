import { useQuery } from '@tanstack/react-query';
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
