import { IconChevronDown, type Icon } from '@tabler/icons-react';
import { NavLink } from 'react-router';
import logo from '@/assets/logo.png';
import { usePuppy } from '@/shared/puppy/puppyContext';
import { sidebarGroups, sidebarLinks } from './navigation';

function SidebarLink({ to, label, Icon, nested = false }: { to: string; label: string; Icon: Icon; nested?: boolean }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={`flex items-center gap-2.5 border-2 border-transparent px-4 aria-[current=page]:-rotate-2 aria-[current=page]:rounded-(--hand) aria-[current=page]:border-ochre aria-[current=page]:text-ochre ${
        nested ? 'ml-3.5 min-h-10 text-[15px] font-semibold' : 'min-h-11 text-base font-extrabold'
      }`}
    >
      <Icon size={20} aria-hidden className="shrink-0" />
      {label}
    </NavLink>
  );
}

/** The table of contents of the notebook. */
export function Sidebar() {
  const puppy = usePuppy();
  return (
    <aside className="sticky top-0 flex h-dvh w-60 shrink-0 flex-col gap-1.5 overflow-y-auto bg-cream [background-image:var(--wave-down)] bg-right bg-repeat-y px-[18px] py-6">
      <img src={logo} alt="PupHub" className="mb-5 h-9 self-start" />
      <nav aria-label="Navigation principale" className="flex flex-col gap-1.5">
        {sidebarGroups.map((group) => (
          <details key={group.label} open className="group">
            <summary className="flex min-h-11 list-none items-center justify-between px-[18px] text-[17px] font-extrabold [&::-webkit-details-marker]:hidden">
              {group.label}
              <IconChevronDown size={18} aria-hidden className="group-open:rotate-180" />
            </summary>
            {group.links.map((link) => (
              <SidebarLink key={link.to} {...link} nested />
            ))}
          </details>
        ))}
        {sidebarLinks.map((link) => (
          <SidebarLink key={link.to} {...link} />
        ))}
      </nav>
      <div className="mt-auto flex items-center gap-3 pt-4">
        <span aria-hidden className="grid h-[46px] w-12 flex-none -rotate-6 place-items-center rounded-(--hand) border-2 border-ochre text-[22px] font-extrabold text-ochre">
          {puppy.name.charAt(0).toUpperCase()}
        </span>
        <span className="min-w-0 leading-tight">
          <b className="block truncate text-lg">{puppy.name}</b>
          <span className="text-xs">{puppy.age.months} mois</span>
        </span>
      </div>
    </aside>
  );
}
