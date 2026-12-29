import {
  IconBell,
  IconCalendarEvent,
  IconCheck,
  IconDogBowl,
  IconDroplet,
  IconHome,
  IconNotes,
  IconPaw,
  IconRubberStamp,
  IconTarget,
  IconWalk,
} from '@tabler/icons-react';

const today = { to: '/', label: "Aujourd'hui", Icon: IconHome };
const day = { to: '/day', label: 'Ma journée', Icon: IconCalendarEvent };
const reminders = { to: '/reminders', label: 'Rappels', Icon: IconBell };
const checklist = { to: '/checklist', label: "Avant l'arrivée", Icon: IconCheck };
const needs = { to: '/needs', label: 'Besoins', Icon: IconDroplet };
const walks = { to: '/walks', label: 'Balades', Icon: IconWalk };
const exercises = { to: '/obedience', label: 'Exercices', Icon: IconPaw };
const goals = { to: '/goals', label: 'Objectifs', Icon: IconTarget };

export const sidebarGroups = [
  { label: 'Carnet', links: [today, day, reminders, checklist] },
  { label: 'Suivi', links: [needs, walks] },
  { label: 'Dressage', links: [exercises, goals] },
];

export const sidebarLinks = [
  { to: '/achievements', label: 'Tampons', Icon: IconRubberStamp },
  { to: '/profile', label: 'Profil du chiot', Icon: IconDogBowl },
];

/** `paths` are the pages that light the tab up. */
export const bottomLinks = [
  { to: '/', label: 'Carnet', Icon: IconHome, paths: ['/', '/day'] },
  { to: '/needs', label: 'Suivi', Icon: IconNotes, paths: ['/needs', '/walks'] },
  { to: '/obedience', label: 'Dressage', Icon: IconPaw, paths: ['/obedience', '/goals'] },
  { to: '/achievements', label: 'Tampons', Icon: IconRubberStamp, paths: ['/achievements'] },
];
