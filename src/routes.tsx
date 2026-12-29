import { Navigate, type RouteObject } from 'react-router';
import { AppLayout } from '@/layouts/AppLayout';
import { AccessPage } from '@/pages/access/AccessPage';
import { AchievementsPage } from '@/pages/achievements/AchievementsPage';
import { ChecklistPage } from '@/pages/checklist/ChecklistPage';
import { DayPage } from '@/pages/day/DayPage';
import { GoalsPage } from '@/pages/goals/GoalsPage';
import { ExercisesHistory } from '@/pages/history/ExercisesHistory';
import { NeedsHistory } from '@/pages/history/NeedsHistory';
import { WalksHistory } from '@/pages/history/WalksHistory';
import { HomePage } from '@/pages/home/HomePage';
import { NeedsPage } from '@/pages/needs/NeedsPage';
import { ObediencePage } from '@/pages/obedience/ObediencePage';
import { ProfilePage } from '@/pages/profile/ProfilePage';
import { RemindersPage } from '@/pages/reminders/RemindersPage';
import { WalksPage } from '@/pages/walks/WalksPage';
import { PuppyGate } from '@/shared/puppy/PuppyGate';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: (
      <PuppyGate>
        <AppLayout />
      </PuppyGate>
    ),
    children: [
      { index: true, element: <HomePage /> },
      { path: 'day', element: <DayPage /> },
      { path: 'needs', element: <NeedsPage /> },
      { path: 'needs/history', element: <NeedsHistory /> },
      { path: 'walks', element: <WalksPage /> },
      { path: 'walks/history', element: <WalksHistory /> },
      { path: 'obedience', element: <ObediencePage /> },
      { path: 'obedience/history', element: <ExercisesHistory /> },
      { path: 'achievements', element: <AchievementsPage /> },
      { path: 'profile', element: <ProfilePage /> },
      { path: 'profile/access', element: <AccessPage /> },
      { path: 'reminders', element: <RemindersPage /> },
      { path: 'goals', element: <GoalsPage /> },
      { path: 'checklist', element: <ChecklistPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
];
