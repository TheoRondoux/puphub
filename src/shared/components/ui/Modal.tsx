import { IconX } from '@tabler/icons-react';
import { useEffect, useId, useRef, type ReactNode } from 'react';

interface ModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

/** Centred window on large screens, bottom sheet on phones. */
export function Modal({ title, onClose, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="mx-auto mt-auto mb-0 max-h-[92dvh] w-full max-w-none overflow-auto rounded-t-3xl bg-milk px-5 pt-3 pb-6 text-ink backdrop:bg-night/60 sm:my-auto sm:max-w-[520px] sm:rounded-[22px] sm:p-[22px]"
    >
      <div className="flex flex-col gap-3">
        <div aria-hidden className="h-[5px] w-11 self-center rounded-full bg-caramel sm:hidden" />
        <div className="flex items-center justify-between">
          <h2 id={titleId} className="text-[22px] font-extrabold">
            {title}
          </h2>
          <button type="button" aria-label="Fermer" onClick={onClose} className="grid size-11 place-items-center">
            <IconX aria-hidden />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
