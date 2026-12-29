import { IconPaw } from '@tabler/icons-react';
import { useQueryClient } from '@tanstack/react-query';
import { useRef, useState, type ReactNode, type TouchEvent } from 'react';

/** How far the page follows the finger: less than one for one, so the pull feels held back. */
const RESISTANCE = 0.6;
/** Height of the gap from which letting go reads the page again, in pixels. */
const TRIGGER = 96;
/** Height of the gap while the page is read, and the most it can be pulled open. */
const OPEN = 132;
/** One full beat of the paw, even when the answer comes back at once. */
const SHORTEST_REFRESH_MS = 1000;

export function PullToRefresh({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const startRef = useRef<{ x: number; y: number } | null>(null);
  const [pull, setPull] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const reset = () => {
    startRef.current = null;
    setIsDragging(false);
    setPull(0);
  };
  const start = (event: TouchEvent) => {
    // Swiping inside a dialog scrolls or closes it: it is not a pull on the page.
    const isOnPage = !(event.target as Element).closest('dialog');
    const { clientX: x, clientY: y } = event.touches[0];
    startRef.current = !isRefreshing && isOnPage && window.scrollY <= 0 ? { x, y } : null;
  };
  const move = (event: TouchEvent) => {
    const from = startRef.current;
    if (!from) return;
    const { clientX, clientY } = event.touches[0];
    // A sideways swipe belongs to what is under the finger, not to the page.
    if (!isDragging && Math.abs(clientX - from.x) > Math.abs(clientY - from.y)) return reset();
    setIsDragging(true);
    setPull(Math.min(OPEN, Math.max(0, (clientY - from.y) * RESISTANCE)));
  };
  const end = async (event: TouchEvent) => {
    const from = startRef.current;
    reset();
    if (!from || (event.changedTouches[0].clientY - from.y) * RESISTANCE < TRIGGER) return;
    setIsRefreshing(true);
    await Promise.all([
      queryClient.refetchQueries({ type: 'active' }),
      new Promise((resolve) => setTimeout(resolve, SHORTEST_REFRESH_MS)),
    ]);
    setIsRefreshing(false);
  };

  const height = isRefreshing ? OPEN : pull;
  const progress = Math.min(1, height / TRIGGER);

  return (
    <div
      className="flex flex-1 flex-col"
      onTouchStart={start}
      onTouchMove={move}
      onTouchEnd={end}
      onTouchCancel={reset}
    >
      <div
        className={`flex shrink-0 items-center justify-center overflow-hidden ${isDragging ? '' : 'motion-safe:transition-[height] motion-safe:duration-200'}`}
        style={{ height }}
      >
        {height > 0 && (
          <div
            data-testid="pull-indicator"
            role={isRefreshing ? 'status' : undefined}
            className="flex shrink-0 flex-col items-center gap-2 text-[13px] font-bold"
            // It grows with the gap, so a short pull never shows it cut off.
            style={{ opacity: progress, scale: progress }}
          >
            <span className="relative grid size-16 place-items-center text-ochre">
              {/* A ring drawn by hand: it turns with the finger, then by itself while the page is read. */}
              <svg
                viewBox="0 0 64 64"
                fill="none"
                stroke="currentColor"
                strokeWidth={3}
                strokeLinecap="round"
                aria-hidden
                className={`absolute inset-0 ${isRefreshing ? 'motion-safe:animate-spin' : ''}`}
                style={isRefreshing ? undefined : { rotate: `${progress * 270}deg` }}
              >
                <path d="M34 5C49 6 60 18 59 33C58 48 46 60 31 59C17 58 5 47 5 32C5 20 12 11 21 7" />
              </svg>
              <IconPaw size={28} aria-hidden className={isRefreshing ? 'motion-safe:animate-paw-tap' : ''} />
            </span>
            Le carnet se met à jour…
          </div>
        )}
      </div>
      {children}
    </div>
  );
}
