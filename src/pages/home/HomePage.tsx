import { useDashboard } from '@/api/dashboard/queries';
import { DesktopHome } from '@/pages/home/components/DesktopHome';
import { HomeLoading } from '@/pages/home/components/HomeLoading';
import { MobileHome } from '@/pages/home/components/MobileHome';
import { QueryError } from '@/shared/components/ui/Feedback';
import { useIsDesktop } from '@/shared/lib/useMediaQuery';

export function HomePage() {
  const isDesktop = useIsDesktop();
  const { data: dashboard, isError } = useDashboard();

  if (isError) {
    return (
      <div className="lg:px-10 lg:py-7">
        <QueryError />
      </div>
    );
  }
  if (!dashboard) return <HomeLoading isDesktop={isDesktop} />;
  return isDesktop ? <DesktopHome dashboard={dashboard} /> : <MobileHome dashboard={dashboard} />;
}
