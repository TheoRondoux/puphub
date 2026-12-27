import { useQuery } from '@tanstack/react-query';
import { api } from '../client';
import { puppyPath } from '../hooks';
import type { Puppy } from '../puppy/types';

const readAsDataUrl = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });

export function uploadPhoto(puppyId: number, photo: File) {
  const form = new FormData();
  form.append('file', photo);
  return api.put<void>(`${puppyPath(puppyId)}/photo`, form);
}

/** The puppy photo as a data URL, or undefined when there is none. */
export function usePhoto(puppy: Puppy) {
  return useQuery({
    queryKey: ['photo', puppy.id],
    queryFn: async () => readAsDataUrl(await api.getBlob(`${puppyPath(puppy.id)}/photo`)),
    enabled: puppy.hasPhoto,
  }).data;
}
