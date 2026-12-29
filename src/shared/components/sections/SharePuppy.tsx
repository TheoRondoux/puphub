import { IconShare } from '@tabler/icons-react';
import { useState } from 'react';
import { useInvite } from '@/api/sharing/queries';
import { Button } from '@/shared/components/ui/Button';
import { Modal } from '@/shared/components/ui/Modal';
import { usePuppy } from '@/shared/puppy/puppyContext';

/** A button that draws a new sharing code and shows it, for the owner to pass on. */
export function SharePuppy({ label, variant }: { label: string; variant?: 'primary' | 'outline' }) {
  const puppy = usePuppy();
  const invite = useInvite();
  const [isOpen, setIsOpen] = useState(false);
  const [copy, setCopy] = useState<'copied' | 'failed' | null>(null);

  const open = () => {
    setIsOpen(true);
    setCopy(null);
    invite.mutate();
  };

  const copyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopy('copied');
    } catch {
      setCopy('failed');
    }
  };

  return (
    <>
      <Button variant={variant} onClick={open}>
        <IconShare size={20} aria-hidden />
        {label}
      </Button>
      {isOpen && (
        <Modal title={`Partager ${puppy.name}`} onClose={() => setIsOpen(false)}>
          <p>La personne touche « On m'a partagé un chiot » sur la première page, puis saisit ce code.</p>
          {invite.isError ? (
            <>
              <p role="alert" className="snack snack-error">Impossible de créer un code.</p>
              <Button onClick={() => invite.mutate()}>Réessayer</Button>
            </>
          ) : (
            <>
              <output aria-label="Code de partage"
                className="block rounded-(--hand-button) border-2 border-dashed border-ochre px-2 py-4 text-center text-[40px] font-extrabold tracking-[6px] text-ochre">
                {invite.data?.code ?? '···-···'}
              </output>
              <p className="detail">Il sert une seule fois, pendant 7 jours, et remplace le code précédent.</p>
              {copy === 'failed' && <p role="alert">Copie impossible : recopie le code à la main.</p>}
              <Button disabled={!invite.data} onClick={() => copyCode(invite.data!.code)}>
                {copy === 'copied' ? 'Code copié' : 'Copier le code'}
              </Button>
            </>
          )}
        </Modal>
      )}
    </>
  );
}
