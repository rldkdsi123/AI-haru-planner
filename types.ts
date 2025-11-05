
export enum Priority {
  High = '높음',
  Medium = '중간',
  Low = '낮음',
}

export enum Category {
  Work = '업무',
  Study = '공부',
  Exercise = '운동',
  Personal = '개인',
  Meal = '식사',
  Other = '기타',
}

export interface Task {
  time: string;
  action: string;
  priority: Priority;
  category: Category;
}

export interface Schedule {
  id: string;
  date: string;
  tasks: Task[];
  originalText: string;
}
