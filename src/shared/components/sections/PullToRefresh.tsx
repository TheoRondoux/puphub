import { IconLoader2, IconPaw } from '@tabler/icons-react';
import { useQueryClient } from '@tanstack/react-query';
import { useRef, useState, type ReactNode, type TouchEvent } from 'react';

/** How far down the page must be pulled to read it again, in pixels. */
const PULL_TO_REFRESH = 90;

export function PullToRefresh({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const startRef = useRef<number | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const start = (event: TouchEvent) => {
    // Swiping inside a dialog scrolls or closes it: it is not a pull on the page.
    const isOnPage = !(event.target as Element).closest('dialog');
    startRef.current = isOnPage && window.scrollY === 0 ? event.touches[0].clientY : null;
  };
  const end = async (event: TouchEvent) => {
    const from = startRef.current;
    startRef.current = null;
    if (from === null || isRefreshing || event.changedTouches[0].clientY - from < PULL_TO_REFRESH) return;
    setIsRefreshing(true);
    await queryClient.refetchQueries({ type: 'active' });
    setIsRefreshing(false);
  };

  return (
    <div className="flex flex-1 flex-col" onTouchStart={start} onTouchEnd={end}>
      {isRefreshing && (
        <div role="status" className="flex h-32 flex-col items-center justify-center gap-2 text-[13px] font-bold">
          <span className="relative grid size-16 place-items-center text-ochre">
            <IconLoader2 size={64} stroke={1} aria-hidden className="absolute motion-safe:animate-spin" />
            <IconPaw size={28} aria-hidden />
          </span>
          Le carnet se met à jour…
        </div>
      )}
      {children}
    </div>
  );
}
