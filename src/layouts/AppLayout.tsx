import { useLayoutEffect } from 'react';
import { Outlet, useLocation } from 'react-router';
import { PullToRefresh } from '@/shared/components/sections/PullToRefresh';
import { useIsDesktop } from '@/shared/lib/useMediaQuery';
import { QuickActionProvider } from '@/shared/quickActions/QuickActionProvider';
import { BottomNav } from './BottomNav';
import { Sidebar } from './Sidebar';

/** Application shell: table of contents on large screens, bottom navigation on phones. */
export function AppLayout() {
  const isDesktop = useIsDesktop();
  const { pathname } = useLocation();

  // On phones a new page is read from its top, not from where the previous one was left.
  useLayoutEffect(() => {
    if (!isDesktop) window.scrollTo(0, 0);
  }, [pathname, isDesktop]);

  return (
    <QuickActionProvider>
      <div className="flex min-h-dvh">
        {isDesktop && <Sidebar />}
        <main className="flex min-w-0 flex-1 flex-col px-[26px] pt-6 pb-32 lg:p-0">
          {isDesktop ? (
            <Outlet />
          ) : (
            <PullToRefresh>
              <Outlet />
            </PullToRefresh>
          )}
        </main>
        {!isDesktop && <BottomNav />}
      </div>
    </QuickActionProvider>
  );
}
