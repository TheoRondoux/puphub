import { NavLink } from 'react-router';
import { bottomLinks } from './navigation';

export function BottomNav() {
  return (
    <nav
      aria-label="Navigation principale"
      className="fixed inset-x-0 bottom-0 z-10 flex bg-night px-1.5 pt-2 pb-[max(env(safe-area-inset-bottom),18px)]"
    >
      {bottomLinks.map(({ to, label, Icon }) => (
        <NavLink
          key={to}
          to={to}
          end
          className={({ isActive }) =>
            `flex min-w-0 flex-1 flex-col items-center gap-1 text-[11px] ${
              isActive ? 'font-extrabold text-cream' : 'font-semibold text-caramel'
            }`
          }
        >
          {({ isActive }) => (
            <>
              {/* Pill behind the icon: the selected tab must not rely on a shade of text alone. */}
              <span
                className={`grid h-8 w-14 place-items-center rounded-full motion-safe:transition-colors ${
                  isActive ? 'bg-caramel text-ink' : ''
                }`}
              >
                <Icon size={22} aria-hidden />
              </span>
              {label}
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
