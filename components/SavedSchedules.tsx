
import React from 'react';
import type { Schedule } from '../types';

interface SavedSchedulesProps {
  schedules: Schedule[];
  onView: (id: string) => void;
  onDelete: (id: string) => void;
}

const TrashIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500 hover:text-red-500 transition-colors"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
);

export const SavedSchedules: React.FC<SavedSchedulesProps> = ({ schedules, onView, onDelete }) => {
  
  if (schedules.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 text-center">
        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">저장된 일정이 없어요</h3>
        <p className="text-slate-500 dark:text-slate-400">새로운 일정을 생성하고 저장해보세요!</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
      <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4">저장된 일정 목록</h3>
      <ul className="space-y-3 max-h-96 overflow-y-auto pr-2">
        {schedules.map((schedule) => (
          <li
            key={schedule.id}
            className="group flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg"
          >
            <div className="flex-grow cursor-pointer" onClick={() => onView(schedule.id)}>
                <p className="font-semibold text-slate-700 dark:text-slate-200">{schedule.date}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400 truncate group-hover:text-brand-blue dark:group-hover:text-brand-blue-light transition-colors">{schedule.originalText}</p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (window.confirm(`'${schedule.date}' 일정을 삭제하시겠습니까?`)) {
                    onDelete(schedule.id);
                }
              }}
              className="ml-4 p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-600"
            >
              <TrashIcon />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
