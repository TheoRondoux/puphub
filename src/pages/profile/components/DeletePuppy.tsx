import { IconTrash } from '@tabler/icons-react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useDeletePuppy } from '@/api/puppy/queries';
import { Button } from '@/shared/components/ui/Button';
import { MutationError } from '@/shared/components/ui/Feedback';
import { Modal } from '@/shared/components/ui/Modal';
import { usePuppy } from '@/shared/puppy/puppyContext';

/** Erasing everything asks for a confirmation first. */
export function DeletePuppy() {
  const puppy = usePuppy();
  const navigate = useNavigate();
  const deletePuppy = useDeletePuppy();
  const [isConfirming, setIsConfirming] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setIsConfirming(true)} className="link mt-12 w-full justify-center gap-2 text-[15px]">
        <IconTrash size={18} aria-hidden />
        Supprimer le profil de {puppy.name}
      </button>
      {isConfirming && (
        <Modal title={`Supprimer ${puppy.name} ?`} onClose={() => setIsConfirming(false)}>
          {(close) => (
            <div className="flex flex-col gap-4">
              <p>Ses besoins, balades, exercices et tampons seront effacés. Cette action est définitive.</p>
              <MutationError visible={deletePuppy.isError} />
              <Button disabled={deletePuppy.isPending}
                onClick={() => deletePuppy.mutate(puppy.id, { onSuccess: () => navigate('/') })}>
                Supprimer définitivement
              </Button>
              <Button variant="outline" onClick={() => close()}>Annuler</Button>
            </div>
          )}
        </Modal>
      )}
    </>
  );
}
