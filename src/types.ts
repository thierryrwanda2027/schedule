export type Category = 'Mind' | 'German' | 'Body' | 'Money' | 'Academic' | 'Content' | 'Sleep' | 'Teaching';

export interface ScheduleItem {
  time: string;
  category: Category;
  title: string;
  description: string;
  dotColor: string;
}

export interface DaySchedule {
  id: string;
  name: string;
  fullName: string;
  subtitle: string;
  items: ScheduleItem[];
}
