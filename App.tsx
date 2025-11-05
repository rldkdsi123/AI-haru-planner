
import React, { useState, useEffect, useMemo } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import type { Task, Schedule } from './types';
import { generateScheduleFromText } from './services/geminiService';
import { ScheduleInputForm } from './components/ScheduleInputForm';
import { ScheduleDisplay } from './components/ScheduleDisplay';
import { SavedSchedules } from './components/SavedSchedules';

const SunIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>
);

const MoonIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>
);


const App: React.FC = () => {
    const [isDarkMode, setIsDarkMode] = useLocalStorage('dark-mode', false);
    const [inputText, setInputText] = useState('');
    const [currentSchedule, setCurrentSchedule] = useState<Schedule | null>(null);
    const [savedSchedules, setSavedSchedules] = useLocalStorage<Schedule[]>('schedules', []);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);
    
    const handleGenerateSchedule = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const tasks = await generateScheduleFromText(inputText);
            setCurrentSchedule({
                id: Date.now().toString(),
                date: new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' }),
                tasks,
                originalText: inputText,
            });
            setInputText('');
        } catch (e: unknown) {
            setError(e instanceof Error ? e.message : '알 수 없는 오류가 발생했습니다.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleSaveSchedule = () => {
        if (currentSchedule && !savedSchedules.some(s => s.id === currentSchedule.id)) {
            setSavedSchedules(prev => [currentSchedule, ...prev]);
        }
    };

    const handleViewSchedule = (id: string) => {
        const scheduleToView = savedSchedules.find(s => s.id === id);
        if (scheduleToView) {
            setCurrentSchedule(scheduleToView);
        }
    };

    const handleDeleteSchedule = (id: string) => {
        setSavedSchedules(prev => prev.filter(s => s.id !== id));
        if (currentSchedule?.id === id) {
            setCurrentSchedule(null);
        }
    };

    const handleCreateNew = () => {
        setCurrentSchedule(null);
        setInputText('');
        setError(null);
    };

    const isCurrentScheduleSaved = useMemo(() => {
        if (!currentSchedule) return false;
        return savedSchedules.some(s => s.id === currentSchedule.id);
    }, [currentSchedule, savedSchedules]);
    
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 transition-colors duration-300">
            <header className="py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                <div className="flex items-center space-x-2">
                   <svg className="w-8 h-8 text-brand-blue" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14 2V8H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M16 13H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M16 17H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10 9H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                   <h1 className="text-2xl font-bold text-slate-900 dark:text-white">AI 하루 정리 플래너</h1>
                </div>
                <button
                    onClick={() => setIsDarkMode(!isDarkMode)}
                    className="p-2 rounded-full bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors"
                >
                    {isDarkMode ? <SunIcon className="w-5 h-5 text-yellow-400"/> : <MoonIcon className="w-5 h-5 text-slate-700"/>}
                </button>
            </header>

            <main className="container mx-auto p-4 sm:p-6 lg:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        {error && (
                            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-6" role="alert">
                                <strong className="font-bold">오류: </strong>
                                <span className="block sm:inline">{error}</span>
                            </div>
                        )}
                        
                        {currentSchedule ? (
                            <ScheduleDisplay 
                                schedule={currentSchedule} 
                                onSave={handleSaveSchedule} 
                                isSaved={isCurrentScheduleSaved}
                                onNew={handleCreateNew} 
                            />
                        ) : (
                            <ScheduleInputForm
                                inputText={inputText}
                                setInputText={setInputText}
                                onGenerate={handleGenerateSchedule}
                                isLoading={isLoading}
                            />
                        )}
                    </div>
                    <div className="lg:col-span-1">
                        <SavedSchedules 
                            schedules={savedSchedules}
                            onView={handleViewSchedule}
                            onDelete={handleDeleteSchedule}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;
