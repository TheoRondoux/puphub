import { IconPlus } from '@tabler/icons-react';
import { Link, useLocation } from 'react-router';
import { useQuickActions } from '@/shared/quickActions/quickActionContext';
import { bottomLinks } from './navigation';

export function BottomNav() {
  const { pathname } = useLocation();
  const { openAction } = useQuickActions();
  const section = `/${pathname.split('/')[1]}`;

  const tab = ({ to, label, Icon, paths }: (typeof bottomLinks)[number]) => {
    const isActive = paths.includes(section);
    return (
      <Link
        key={to}
        to={to}
        aria-current={isActive ? 'page' : undefined}
        className={`flex min-h-11 flex-col items-center justify-center gap-0.5 ${isActive ? 'text-ochre' : ''}`}
      >
        {/* The selected tab is circled by hand. */}
        <span className={`border-2 px-3 py-[3px] ${isActive ? '-rotate-4 rounded-(--hand) border-ochre' : 'border-transparent'}`}>
          <Icon size={22} aria-hidden />
        </span>
        {label}
      </Link>
    );
  };

  return (
    <nav
      aria-label="Navigation principale"
      className="bottom-bar fixed inset-x-0 bottom-0 z-10 grid grid-cols-[1fr_1fr_80px_1fr_1fr] items-center pt-2 pb-[max(env(safe-area-inset-bottom),12px)] text-xs font-extrabold"
    >
      {bottomLinks.slice(0, 2).map(tab)}
      <button type="button" aria-label="Noter un besoin" onClick={() => openAction('need')} className="grid place-items-center">
        <span className="grid h-[52px] w-[54px] place-items-center rounded-(--hand) bg-ochre text-cream">
          <IconPlus size={30} aria-hidden />
        </span>
      </button>
      {bottomLinks.slice(2).map(tab)}
    </nav>
  );
}
