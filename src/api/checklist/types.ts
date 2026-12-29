export type ChecklistCategory = 'EQUIPMENT' | 'PREPARATION';

export interface ChecklistItem {
  id: number;
  label: string;
  checked: boolean;
  category: ChecklistCategory;
}
