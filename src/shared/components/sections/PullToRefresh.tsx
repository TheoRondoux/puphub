import { IconRefresh } from '@tabler/icons-react';
import { useQueryClient } from '@tanstack/react-query';
import { useRef, useState, type ReactNode, type TouchEvent } from 'react';

/** How far the page follows the finger: less than one for one, so the pull feels held back. */
const RESISTANCE = 0.5;
/** Height of the gap from which letting go reads the page again, in pixels. */
const TRIGGER = 56;
const MAX_PULL = 96;
/** An answer that comes back at once would only make the icon flash. */
const SHORTEST_REFRESH_MS = 600;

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
    setPull(Math.min(MAX_PULL, Math.max(0, (clientY - from.y) * RESISTANCE)));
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

  const height = isRefreshing ? TRIGGER : pull;
  const isArmed = isRefreshing || pull >= TRIGGER;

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
          <span
            data-testid="pull-indicator"
            className={`grid size-10 shrink-0 place-items-center rounded-full border shadow-sm transition-colors ${isArmed ? 'border-ochre bg-ochre text-paper' : 'border-rule bg-cream text-ochre'}`}
            // It grows with the gap, so a short pull never shows it cut off.
            style={{ opacity: Math.min(1, height / TRIGGER), scale: Math.min(1, height / 40) }}
          >
            {/* The arrows turn with the finger, then by themselves while the page is read. */}
            <IconRefresh
              size={22}
              aria-hidden
              className={isRefreshing ? 'motion-safe:animate-spin' : ''}
              style={isRefreshing ? undefined : { transform: `rotate(${(pull / TRIGGER) * 270}deg)` }}
            />
          </span>
        )}
      </div>
      <span role="status" className="sr-only">
        {isRefreshing ? 'Le carnet se met à jour…' : ''}
      </span>
      {children}
    </div>
  );
}
