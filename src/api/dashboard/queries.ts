import { usePuppyQuery } from '../hooks';
import { normalizeStep } from '../day/queries';
import type { Dashboard } from './types';

export const useDashboard = () =>
  usePuppyQuery<Dashboard>(['dashboard'], '/dashboard', (dashboard) => ({
    ...dashboard,
    upcomingSteps: dashboard.upcomingSteps.map(normalizeStep),
  }));
