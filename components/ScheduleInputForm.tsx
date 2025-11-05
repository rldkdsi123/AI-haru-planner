
import React from 'react';

interface ScheduleInputFormProps {
  inputText: string;
  setInputText: (text: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

const LoadingSpinner: React.FC = () => (
  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

export const ScheduleInputForm: React.FC<ScheduleInputFormProps> = ({ inputText, setInputText, onGenerate, isLoading }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isLoading) return;
    onGenerate();
  };

  return (
    <div className="w-full max-w-2xl mx-auto animate-fade-in">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 md:p-8">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">오늘의 계획을 알려주세요</h2>
        <p className="text-slate-500 dark:text-slate-400 mb-6">한 문장으로 하루를 요약하면, AI가 똑똑하게 정리해드릴게요.</p>
        <form onSubmit={handleSubmit}>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="예) 아침에 조깅하고, 오전엔 보고서 쓰고, 점심 먹고 오후엔 친구 만나고 저녁엔 운동할 거야."
            className="w-full h-32 p-4 border border-slate-300 dark:border-slate-600 rounded-lg bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 focus:ring-2 focus:ring-brand-blue-light focus:border-brand-blue-light transition duration-200 resize-none"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !inputText.trim()}
            className="mt-4 w-full flex items-center justify-center bg-brand-blue hover:bg-brand-blue-dark text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out disabled:bg-slate-400 disabled:cursor-not-allowed"
          >
            {isLoading ? <LoadingSpinner /> : null}
            {isLoading ? '일정 생성 중...' : 'AI로 일정 만들기'}
          </button>
        </form>
      </div>
    </div>
  );
};
