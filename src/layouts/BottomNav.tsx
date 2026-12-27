import { NavLink } from 'react-router';
import { bottomLinks } from './navigation';

export function BottomNav() {
  return (
    <nav
      aria-label="Navigation principale"
      className="fixed inset-x-0 bottom-0 z-10 flex justify-around bg-night px-1.5 pt-2.5 pb-[max(env(safe-area-inset-bottom),18px)]"
    >
      {bottomLinks.map(({ to, label, Icon }) => (
        <NavLink
          key={to}
          to={to}
          end
          className={({ isActive }) =>
            `flex min-w-16 flex-col items-center gap-1 text-[11px] ${
              isActive ? 'font-extrabold text-cream' : 'font-semibold text-caramel'
            }`
          }
        >
          <Icon size={22} aria-hidden />
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
