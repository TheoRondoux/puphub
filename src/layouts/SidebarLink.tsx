import { type Icon } from '@tabler/icons-react';
import { NavLink } from 'react-router';

export function SidebarLink({ to, label, Icon, nested = false }: { to: string; label: string; Icon: Icon; nested?: boolean }) {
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
