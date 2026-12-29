import { IconX } from '@tabler/icons-react';
import { useEffect, useId, useRef, type PointerEvent, type ReactNode } from 'react';

/** Plays the closing animation, closes the dialog, then runs `after`. */
export type CloseModal = (after?: () => void) => void;

interface ModalProps {
  title: string;
  /** Called once the closing animation is over. */
  onClose: () => void;
  /** Use the function form to close the dialog from its content. */
  children: ReactNode | ((close: CloseModal) => ReactNode);
}

const animationClass = [
  'motion-safe:animate-sheet-in motion-safe:data-closing:animate-sheet-out',
  'sm:motion-safe:animate-pop-in sm:motion-safe:data-closing:animate-pop-out',
  'motion-safe:backdrop:animate-fade-in motion-safe:data-closing:backdrop:animate-fade-out',
].join(' ');

/** How far down the handle must be pulled to close the sheet, in pixels. */
const DRAG_TO_CLOSE = 80;

/** Centred window on large screens, bottom sheet on phones. */
export function Modal({ title, onClose, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const dragStartRef = useRef<number | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    // Otherwise the browser focuses the first button, the close cross.
    dialog?.focus();
    return () => dialog?.close();
  }, []);

  const close: CloseModal = async (after) => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.dataset.closing !== undefined) return;
    dialog.dataset.closing = '';
    // Resolves at once when there is no animation (reduced motion).
    await Promise.allSettled(dialog.getAnimations().map((animation) => animation.finished));
    onClose();
    after?.();
  };

  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary) return;
    dragStartRef.current = event.clientY;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  // The sheet follows the finger, downwards only.
  const drag = (event: PointerEvent<HTMLDivElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || dragStartRef.current === null) return;
    dialog.style.transition = 'none';
    dialog.style.translate = `0 ${Math.max(0, event.clientY - dragStartRef.current)}px`;
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || dragStartRef.current === null) return;
    const distance = event.clientY - dragStartRef.current;
    dragStartRef.current = null;
    dialog.style.transition = '';
    // When closing, the offset stays so that the sheet leaves from where it was dropped.
    if (event.type === 'pointerup' && distance > DRAG_TO_CLOSE) close();
    else dialog.style.translate = '';
  };

  return (
    <dialog
      ref={dialogRef}
      tabIndex={-1}
      aria-labelledby={titleId}
      onCancel={(event) => {
        // A dialog opened from this one handles its own dismissal.
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        close();
      }}
      // The browser can close the dialog by itself (e.g. Escape pressed twice).
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
      className={`mx-auto mt-auto mb-0 max-h-[94dvh] w-full max-w-none overflow-auto rounded-t-3xl bg-paper px-[26px] pt-3 pb-[max(env(safe-area-inset-bottom),24px)] text-ink outline-none backdrop:bg-ink/60 sm:my-auto sm:max-w-[520px] sm:rounded-[20px] sm:border-[1.5px] sm:border-ink/35 sm:px-[30px] sm:pt-[22px] sm:pb-7 motion-safe:transition-[translate] ${animationClass}`}
    >
      <div className="flex flex-col gap-4">
        {/* The touch area is larger than the visible bar. */}
        <div
          aria-hidden
          data-testid="sheet-handle"
          onPointerDown={startDrag}
          onPointerMove={drag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className="-mx-[26px] -my-3 flex touch-none justify-center py-3 sm:hidden"
        >
          <div className="h-[5px] w-11 rounded-full bg-rule" />
        </div>
        <div className="flex items-center justify-between">
          <h2 id={titleId} className="text-[28px] leading-tight font-extrabold">
            {title}
          </h2>
          <button type="button" aria-label="Fermer" onClick={() => close()} className="grid size-11 place-items-center">
            <IconX aria-hidden />
          </button>
        </div>
        {typeof children === 'function' ? children(close) : children}
      </div>
    </dialog>
  );
}
