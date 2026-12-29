import { NeedsHistory } from '@/pages/history/NeedsHistory';
import { useIsDesktop } from '@/shared/lib/useMediaQuery';
import { TodayNeeds } from '@/pages/needs/components/TodayNeeds';

/** Large screens open the whole history; phones show the day. */
export function NeedsPage() {
  return useIsDesktop() ? <NeedsHistory /> : <TodayNeeds />;
}
