import {
  IconCalendarEvent,
  IconCheck,
  IconDogBowl,
  IconDroplet,
  IconHome,
  IconPaw,
  IconTrophy,
  IconWalk,
} from '@tabler/icons-react';
import { NavLink, Outlet } from 'react-router';
import { usePuppy } from '../api/queries';
import logo from '../assets/logo.png';
import { formatDate, getAge, toIsoDate } from '../lib/format';
import { useIsDesktop } from '../lib/useMediaQuery';
import { QuickActionProvider } from './QuickActions';

const sidebarLinks = [
  { to: '/', label: 'Tableau de bord', Icon: IconHome },
  { to: '/day', label: 'Ma journée', Icon: IconCalendarEvent },
  { to: '/needs', label: 'Besoins', Icon: IconDroplet },
  { to: '/walks', label: 'Balades', Icon: IconWalk },
  { to: '/obedience', label: 'Obéissance', Icon: IconPaw },
  { to: '/achievements', label: 'Succès', Icon: IconTrophy },
  { to: '/profile', label: 'Profil du chiot', Icon: IconDogBowl },
  { to: '/checklist', label: "Avant l'arrivée", Icon: IconCheck },
];

const bottomLinks = [
  { to: '/', label: 'Accueil', Icon: IconHome },
  { to: '/needs', label: 'Besoins', Icon: IconDroplet },
  { to: '/walks', label: 'Balades', Icon: IconWalk },
  { to: '/obedience', label: 'Obéissance', Icon: IconPaw },
  { to: '/achievements', label: 'Succès', Icon: IconTrophy },
];

function Sidebar() {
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

function BottomNav() {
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
