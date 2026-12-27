import { createContext, useContext } from 'react';

export type QuickAction = 'need' | 'walk' | 'exercise';

interface QuickActionContextValue {
  /** `command` preselects the one practised in the exercise dialog. */
  openAction: (action: QuickAction, command?: string) => void;
}

export const QuickActionContext = createContext<QuickActionContextValue | null>(null);

export function useQuickActions() {
  const context = useContext(QuickActionContext);
  if (!context) throw new Error('useQuickActions must be used inside QuickActionProvider');
  return context;
}
