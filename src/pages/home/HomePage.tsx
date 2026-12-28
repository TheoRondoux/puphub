import { DesktopDashboard } from '@/pages/home/components/DesktopDashboard';
import { MobileHome } from '@/pages/home/components/MobileHome';
import { useIsDesktop } from '@/shared/lib/useMediaQuery';

export function HomePage() {
  return useIsDesktop() ? <DesktopDashboard /> : <MobileHome />;
}
