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

const home = { to: '/', Icon: IconHome };
const needs = { to: '/needs', label: 'Besoins', Icon: IconDroplet };
const walks = { to: '/walks', label: 'Balades', Icon: IconWalk };
const obedience = { to: '/obedience', label: 'Obéissance', Icon: IconPaw };
const achievements = { to: '/achievements', label: 'Succès', Icon: IconTrophy };

export const sidebarLinks = [
  { ...home, label: 'Tableau de bord' },
  { to: '/day', label: 'Ma journée', Icon: IconCalendarEvent },
  needs,
  walks,
  obedience,
  achievements,
  { to: '/profile', label: 'Profil du chiot', Icon: IconDogBowl },
  { to: '/checklist', label: "Avant l'arrivée", Icon: IconCheck },
];

export const bottomLinks = [{ ...home, label: 'Accueil' }, needs, walks, obedience, achievements];
