export interface ReminderSettings {
  walkTimes: string[];
  mealTimes: string[];
  walkReminderEnabled: boolean;
  walkReminderMinutesBefore: number;
  mealReminderEnabled: boolean;
  solitudeReminderEnabled: boolean;
  solitudeTime: string;
  quietHoursEnabled: boolean;
  quietStart: string;
  quietEnd: string;
}
