import { createContext, useContext } from 'react';

export type QuickAction = 'need' | 'walk' | 'exercise';

export interface ExerciseOptions {
  /** Preselects the command practised. */
  command?: string;
  /** Leaves out the time spent alone. */
  commandsOnly?: boolean;
}

interface QuickActionContextValue {
  /** `options` only apply to the exercise dialog. */
  openAction: (action: QuickAction, options?: ExerciseOptions) => void;
}

export const QuickActionContext = createContext<QuickActionContextValue | null>(null);

export function useQuickActions() {
  const context = useContext(QuickActionContext);
  if (!context) throw new Error('useQuickActions must be used inside QuickActionProvider');
  return context;
}
