import { useIsDesktop } from '../lib/useMediaQuery';
import { DesktopDashboard } from './home/DesktopDashboard';
import { MobileHome } from './home/MobileHome';

export function HomePage() {
  return useIsDesktop() ? <DesktopDashboard /> : <MobileHome />;
}
