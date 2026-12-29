import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { usePuppyId } from '@/shared/puppy/puppyContext';
import { api } from './client';

export const puppyPath = (puppyId: number) => `/puppies/${puppyId}`;

/** A query on a resource of the current puppy. */
export function usePuppyQuery<TResult>(key: unknown[], path: string, normalize?: (result: TResult) => TResult) {
  const puppyId = usePuppyId();
  return useQuery({
    queryKey: [...key, puppyId],
    queryFn: async () => {
      const result = await api.get<TResult>(`${puppyPath(puppyId)}${path}`);
      return normalize ? normalize(result) : result;
    },
  });
}

/** A mutation after which everything on screen is read again: one record changes several views. */
export function useApiMutation<TInput, TResult>(mutationFn: (input: TInput) => Promise<TResult>, success?: string) {
  const queryClient = useQueryClient();
  return useMutation({ mutationFn, meta: { success }, onSuccess: () => queryClient.invalidateQueries() });
}
