import { useMutation, useQueryClient } from '@tanstack/react-query';
import { usePuppyId } from '@/shared/puppy/puppyContext';
import { api } from '../client';
import { puppyPath, useApiMutation, usePuppyQuery } from '../hooks';
import type { Puppy } from '../puppy/types';
import type { Invitation, Member } from './types';

export const useMembers = () => usePuppyQuery<Member[]>(['members'], '/members');

/** A new code replaces the previous one. */
export function useInvite() {
  const puppyId = usePuppyId();
  return useMutation({ mutationFn: () => api.post<Invitation>(`${puppyPath(puppyId)}/invitations`) });
}

export function useRemoveMember() {
  const puppyId = usePuppyId();
  return useApiMutation(
    (username: string) => api.delete(`${puppyPath(puppyId)}/members/${encodeURIComponent(username)}`),
    'Accès retiré.',
  );
}

/** Joins the puppy of someone else: it becomes the puppy of the account. */
export function useAcceptInvitation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (code: string) => api.post<Puppy>('/invitations/accept', { code }),
    onSuccess: (puppy) => queryClient.setQueryData(['puppy'], puppy),
  });
}
