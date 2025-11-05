
import React from 'react';
import type { Task, Schedule } from '../types';
import { Category, Priority } from '../types';
import { WorkIcon, StudyIcon, ExerciseIcon, PersonalIcon, MealIcon, OtherIcon } from './icons/Icons';

interface ScheduleDisplayProps {
  schedule: Schedule;
  onSave: () => void;
  isSaved: boolean;
  onNew: () => void;
}

const categoryConfig: Record<Category, { icon: React.FC, color: string }> = {
  [Category.Work]: { icon: WorkIcon, color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300' },
  [Category.Study]: { icon: StudyIcon, color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' },
  [Category.Exercise]: { icon: ExerciseIcon, color: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300' },
  [Category.Personal]: { icon: PersonalIcon, color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300' },
  [Category.Meal]: { icon: MealIcon, color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300' },
  [Category.Other]: { icon: OtherIcon, color: 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300' },
};

const priorityConfig: Record<Priority, { color: string, text: string }> = {
  [Priority.High]: { color: 'border-red-500', text: '높음' },
  [Priority.Medium]: { color: 'border-yellow-500', text: '중간' },
  [Priority.Low]: { color: 'border-green-500', text: '낮음' },
};

const TaskCard: React.FC<{ task: Task, isFirst: boolean, isLast: boolean }> = ({ task, isFirst, isLast }) => {
  const Icon = categoryConfig[task.category]?.icon || OtherIcon;
  const categoryColor = categoryConfig[task.category]?.color || categoryConfig.기타.color;
  const priorityStyle = priorityConfig[task.priority];

  return (
    <div className="relative pl-12 pb-8 animate-slide-in-up">
      <div className={`absolute left-[22px] top-1.5 w-0.5 ${isFirst ? 'h-[calc(100%-0.375rem)]' : 'h-full'} ${isLast ? 'h-0' : 'h-full'} bg-slate-300 dark:bg-slate-600`}></div>
      <div className="absolute left-0 top-0 flex items-center justify-center w-11 h-11 bg-white dark:bg-slate-800 rounded-full border-4 border-slate-200 dark:border-slate-700">
        <span className="text-lg font-bold text-brand-blue dark:text-brand-blue-light">{task.time.split('-')[0].trim().substring(0,2)}</span>
      </div>
      
      <div className={`ml-4 bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden border-l-4 ${priorityStyle?.color || 'border-slate-500'}`}>
        <div className="p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{task.time}</p>
              <p className="font-bold text-lg text-slate-800 dark:text-white mt-1">{task.action}</p>
            </div>
            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${categoryColor}`}>
              <Icon /> {task.category}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};


export const ScheduleDisplay: React.FC<ScheduleDisplayProps> = ({ schedule, onSave, isSaved, onNew }) => {
  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-in">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 md:p-8 mb-6">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">생성된 하루 계획</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">"{schedule.originalText}"</p>
        </div>
        
        <div>
            {schedule.tasks.map((task, index) => (
                <TaskCard key={index} task={task} isFirst={index === 0} isLast={index === schedule.tasks.length - 1} />
            ))}
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-4">
            <button
                onClick={onNew}
                className="w-full bg-slate-200 hover:bg-slate-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-800 dark:text-white font-bold py-3 px-4 rounded-lg transition duration-300"
            >
                새 일정 만들기
            </button>
            <button
                onClick={onSave}
                disabled={isSaved}
                className="w-full bg-brand-blue hover:bg-brand-blue-dark text-white font-bold py-3 px-4 rounded-lg transition duration-300 disabled:bg-green-500 disabled:cursor-not-allowed"
            >
                {isSaved ? '저장 완료!' : '이 일정 저장하기'}
            </button>
        </div>
    </div>
  );
};
