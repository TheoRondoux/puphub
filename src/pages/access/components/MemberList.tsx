import { useState } from 'react';
import { useMembers, useRemoveMember } from '@/api/sharing/queries';
import type { Member } from '@/api/sharing/types';
import { Button } from '@/shared/components/ui/Button';
import { Loading, MutationError, QueryError } from '@/shared/components/ui/Feedback';
import { Modal } from '@/shared/components/ui/Modal';
import { formatDate, getDatePart } from '@/shared/lib/format';
import { usePuppy } from '@/shared/puppy/puppyContext';

/** Everyone who has the notebook; only the owner can take it back. */
export function MemberList() {
  const puppy = usePuppy();
  const { data: members, isError } = useMembers();
  const removeMember = useRemoveMember();
  const [removing, setRemoving] = useState<Member | null>(null);
  const isOwner = puppy.role === 'OWNER';

  if (!members) return isError ? <QueryError /> : <Loading />;

  return (
    <>
      <ul aria-label="Personnes">
        {members.map((member) => {
          // The API does not say which member is asking: only the owner can be told apart.
          const isSelf = isOwner && member.role === 'OWNER';
          return (
            <li key={member.username} className="line py-3.5">
              <span className="min-w-0 flex-1">
                <b className="block truncate">{isSelf ? 'Toi' : member.username}</b>
                <span className="detail">{isSelf ? 'Tu gères les accès' : `Depuis le ${formatDate(getDatePart(member.joinedAt))}`}</span>
              </span>
              {member.role === 'OWNER' ? (
                <span className="mark">propriétaire</span>
              ) : (
                isOwner && (
                  <button type="button" className="link text-sm" aria-label={`Retirer ${member.username}`}
                    onClick={() => {
                      removeMember.reset();
                      setRemoving(member);
                    }}>
                    Retirer
                  </button>
                )
              )}
            </li>
          );
        })}
      </ul>
      {isOwner && members.length === 1 && <p className="mt-4">Personne d'autre n'a accès à {puppy.name}.</p>}
      {removing && (
        <Modal title={`Retirer ${removing.username} ?`} onClose={() => setRemoving(null)}>
          {(close) => (
            <div className="flex flex-col gap-4">
              <p>{removing.username} ne verra plus le carnet de {puppy.name}. Les notes déjà ajoutées restent.</p>
              <MutationError visible={removeMember.isError} />
              <Button disabled={removeMember.isPending}
                onClick={() => removeMember.mutate(removing.username, { onSuccess: () => close() })}>
                Retirer l'accès
              </Button>
              <Button variant="outline" onClick={() => close()}>Annuler</Button>
            </div>
          )}
        </Modal>
      )}
    </>
  );
}
