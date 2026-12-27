import { NavLink } from 'react-router';
import { usePuppy } from '@/api/queries';
import logo from '@/assets/logo.png';
import { formatDate, getAge, toIsoDate } from '@/shared/lib/format';
import { sidebarLinks } from './navigation';

export function Sidebar() {
  const { data: puppy } = usePuppy();
  return (
    <aside className="sticky top-0 flex h-dvh w-60 shrink-0 flex-col gap-7 overflow-y-auto bg-night px-5 py-7 text-cream">
      <img src={logo} alt="PupHub" className="w-48" />
      <nav aria-label="Navigation principale" className="flex flex-col gap-1.5">
        {sidebarLinks.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3.5 py-3 ${
                isActive ? 'bg-ochre font-bold text-cream' : 'font-semibold text-caramel hover:bg-ink'
              }`
            }
          >
            <Icon size={20} aria-hidden className="shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>
      {puppy && (
        <div className="mt-auto rounded-2xl bg-ink p-3.5 text-sm">
          <div className="font-bold text-caramel">{puppy.name}</div>
          {puppy.birthDate && (
            <div className="opacity-85">
              {getAge(puppy.birthDate, toIsoDate(new Date())).months} mois · né le{' '}
              {formatDate(puppy.birthDate)}
            </div>
          )}
        </div>
      )}
    </aside>
  );
}
