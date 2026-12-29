import { WalksHistory } from '@/pages/history/WalksHistory';
import { useIsDesktop } from '@/shared/lib/useMediaQuery';
import { RecentWalks } from '@/pages/walks/components/RecentWalks';

export function WalksPage() {
  return useIsDesktop() ? <WalksHistory /> : <RecentWalks />;
}
