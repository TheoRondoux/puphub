import { Navigate, Route, Routes } from 'react-router';
import { AppLayout } from './components/AppLayout';
import { AchievementsPage } from './pages/AchievementsPage';
import { ChecklistPage } from './pages/ChecklistPage';
import { DayPage } from './pages/DayPage';
import { GoalsPage } from './pages/GoalsPage';
import { HomePage } from './pages/HomePage';
import { NeedsPage } from './pages/NeedsPage';
import { ObediencePage } from './pages/ObediencePage';
import { ProfilePage } from './pages/ProfilePage';
import { RemindersPage } from './pages/RemindersPage';
import { WalksPage } from './pages/WalksPage';

export function App() {
  return (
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
  );
}
