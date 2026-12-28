import { Navigate, type RouteObject } from 'react-router';
import { AppLayout } from '@/layouts/AppLayout';
import { AchievementsPage } from '@/pages/achievements/AchievementsPage';
import { ChecklistPage } from '@/pages/checklist/ChecklistPage';
import { DayPage } from '@/pages/day/DayPage';
import { GoalsPage } from '@/pages/goals/GoalsPage';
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
      { path: 'walks', element: <WalksPage /> },
      { path: 'obedience', element: <ObediencePage /> },
      { path: 'achievements', element: <AchievementsPage /> },
      { path: 'profile', element: <ProfilePage /> },
      { path: 'reminders', element: <RemindersPage /> },
      { path: 'goals', element: <GoalsPage /> },
      { path: 'checklist', element: <ChecklistPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
];
