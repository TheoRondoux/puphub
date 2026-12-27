import { Outlet } from 'react-router';
import { useIsDesktop } from '@/shared/lib/useMediaQuery';
import { QuickActionProvider } from '@/shared/quickActions/QuickActionProvider';
import { BottomNav } from './BottomNav';
import { Sidebar } from './Sidebar';

/** Application shell: sidebar on large screens, bottom navigation on phones. */
export function AppLayout() {
  const isDesktop = useIsDesktop();
  return (
    <QuickActionProvider>
      <div className="flex min-h-dvh">
        {isDesktop && <Sidebar />}
        <main className="min-w-0 flex-1 px-5 pt-8 pb-28 lg:px-9 lg:pb-8">
          <Outlet />
        </main>
        {!isDesktop && <BottomNav />}
      </div>
    </QuickActionProvider>
  );
}
