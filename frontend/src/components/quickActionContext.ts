import { createContext, useContext } from 'react';
import type { Achievement } from '../api/types';

export type QuickAction = 'need' | 'walk' | 'exercise';

interface QuickActionContextValue {
  openAction: (action: QuickAction) => void;
  celebrate: (achievement: Achievement | null) => void;
}

export const QuickActionContext = createContext<QuickActionContextValue | null>(null);

export function useQuickActions() {
  const context = useContext(QuickActionContext);
  if (!context) throw new Error('useQuickActions must be used inside QuickActionProvider');
  return context;
}
