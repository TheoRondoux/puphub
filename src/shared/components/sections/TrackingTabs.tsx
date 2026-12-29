import { NavLink } from 'react-router';

/** Phones gather needs and walks under one tab of the bottom bar. */
export function TrackingTabs() {
  return (
    <nav aria-label="Suivi" className="tabs mb-4">
      <NavLink to="/needs" className="tab">Besoins</NavLink>
      <NavLink to="/walks" className="tab">Balades</NavLink>
    </nav>
  );
}
