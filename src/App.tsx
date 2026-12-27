import { Navigate, Route, Routes } from 'react-router';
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

export function App() {
  return (
    <PuppyGate>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="day" element={<DayPage />} />
          <Route path="needs" element={<NeedsPage />} />
          <Route path="walks" element={<WalksPage />} />
          <Route path="obedience" element={<ObediencePage />} />
          <Route path="achievements" element={<AchievementsPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="reminders" element={<RemindersPage />} />
          <Route path="goals" element={<GoalsPage />} />
          <Route path="checklist" element={<ChecklistPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </PuppyGate>
  );
}
