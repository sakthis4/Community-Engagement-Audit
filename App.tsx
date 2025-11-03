import React, { useState, useCallback, useMemo } from 'react';
import type { Answers, Notes, ReportData, Section, Question, DistrictInfo, Answer } from './types';
import { QuestionType } from './types';
import { AUDIT_DATA, MOCK_REPORTS } from './constants';
import { calculateReport } from './services/scoringService';
import Header from './components/Header';
import ReportChart from './components/ReportChart';
import { OverallScoreChart, MaturityDistributionChart, CommonRecommendationsChart } from './components/DashboardCharts';


type AppState = 'dashboard' | 'intro' | 'audit' | 'report';
type SortKey = 'districtName' | 'overallScore' | 'date';
type SortDirection = 'asc' | 'desc';

const App: React.FC = () => {
    const [appState, setAppState] = useState<AppState>('dashboard');
    const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
    const [answers, setAnswers] = useState<Answers>({});
    const [notes, setNotes] = useState<Notes>({});
    const [reports, setReports] = useState<ReportData[]>(MOCK_REPORTS);
    const [activeReport, setActiveReport] = useState<ReportData | null>(null);

    const handleAnswerChange = useCallback((questionId: string, value: any) => {
        setAnswers(prev => ({ ...prev, [questionId]: value }));
    }, []);

    const handleNoteChange = useCallback((questionId: string, value: string) => {
        setNotes(prev => ({ ...prev, [`${questionId}_note`]: value }));
    }, []);

    const startAudit = () => {
        setAnswers(prev => ({
            districtName: prev.districtName,
            intervieweeName: prev.intervieweeName,
            titleRole: prev.titleRole,
            date: prev.date,
        }));
        setNotes({});
        setCurrentSectionIndex(1); // Start at the first real section
        setAppState('audit');
    };
    
    const viewReport = (report: ReportData) => {
        setActiveReport(report);
        setAppState('report');
    };

    const backToDashboard = () => {
        setActiveReport(null);
        setAppState('dashboard');
    };

    const navigateToSection = (index: number) => {
        setCurrentSectionIndex(index);
    };

    const nextSection = () => {
        if (currentSectionIndex < AUDIT_DATA.sections.length - 1) {
            setCurrentSectionIndex(prev => prev + 1);
        }
    };

    const prevSection = () => {
        if (currentSectionIndex > 0) {
            setCurrentSectionIndex(prev => prev - 1);
        }
    };

    const submitAudit = () => {
        const districtInfo: DistrictInfo = {
            districtName: (answers.districtName as string) || 'New District',
            intervieweeName: (answers.intervieweeName as string) || 'N/A',
            titleRole: (answers.titleRole as string) || 'N/A',
            date: (answers.date as string) || new Date().toISOString().split('T')[0],
        };
        const report = calculateReport(answers, notes, districtInfo);
        setReports(prev => [report, ...prev]);
        setActiveReport(report);
        setAppState('report');
        window.scrollTo(0, 0);
    };

    const renderContent = () => {
        switch (appState) {
            case 'dashboard':
                return <DashboardScreen reports={reports} onStartNewAudit={() => setAppState('intro')} onViewReport={viewReport} />;
            case 'intro':
                return <IntroScreen onStart={startAudit} onAnswerChange={handleAnswerChange} answers={answers} />;
            case 'audit':
                const currentSection = AUDIT_DATA.sections[currentSectionIndex];
                const isLast = currentSectionIndex === AUDIT_DATA.sections.length - 1;
                return (
                    <div className="flex flex-col md:flex-row gap-8 max-w-7xl mx-auto">
                        <SidebarNav 
                            sections={AUDIT_DATA.sections} 
                            currentIndex={currentSectionIndex} 
                            onNavClick={navigateToSection}
                            answers={answers}
                        />
                        <div className="flex-1">
                            <AuditScreen
                                key={currentSection.id} // Add key to force re-render with animation
                                section={currentSection}
                                onAnswerChange={handleAnswerChange}
                                onNoteChange={handleNoteChange}
                                answers={answers}
                                notes={notes}
                            />
                            <AuditFooter
                                onNext={nextSection}
                                onPrev={prevSection}
                                onSubmit={submitAudit}
                                isFirst={currentSectionIndex === 1} // Index 0 is intro
                                isLast={isLast}
                            />
                        </div>
                    </div>
                );
            case 'report':
                return activeReport && <ReportScreen data={activeReport} onBack={backToDashboard} />;
            default:
                return <div>Loading...</div>;
        }
    };

    return (
        <div className="bg-slate-50 min-h-screen text-slate-800">
            <Header />
            <main className="container mx-auto p-4 md:p-8">
                {renderContent()}
            </main>
        </div>
    );
};

const DashboardScreen: React.FC<{ reports: ReportData[], onStartNewAudit: () => void, onViewReport: (report: ReportData) => void }> = ({ reports, onStartNewAudit, onViewReport }) => {
    const [filter, setFilter] = useState('All');
    const [sortKey, setSortKey] = useState<SortKey>('date');
    const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

    const getMaturityColor = (level: string) => {
        switch(level) {
            case 'Exemplary': return 'bg-emerald-100 text-emerald-800';
            case 'Proficient': return 'bg-sky-100 text-sky-800';
            case 'Developing': return 'bg-yellow-100 text-yellow-800';
            case 'Emerging': return 'bg-red-100 text-red-800';
            default: return 'bg-slate-100 text-slate-800';
        }
    };

    const handleSort = (key: SortKey) => {
        if (sortKey === key) {
            setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
        } else {
            setSortKey(key);
            setSortDirection('asc');
        }
    };
    
    const sortedAndFilteredReports = useMemo(() => {
        return reports
            .filter(r => filter === 'All' || r.maturityLevel === filter)
            .sort((a, b) => {
                const aVal = sortKey === 'districtName' ? a.districtInfo[sortKey] : a[sortKey];
                const bVal = sortKey === 'districtName' ? b.districtInfo[sortKey] : b[sortKey];
                
                if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
                if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
                return 0;
            });
    }, [reports, filter, sortKey, sortDirection]);

    const SortIcon: React.FC<{ columnKey: SortKey }> = ({ columnKey }) => {
        if (sortKey !== columnKey) return <span className="text-slate-400">↑↓</span>;
        return sortDirection === 'asc' ? <span className="text-slate-800">↑</span> : <span className="text-slate-800">↓</span>;
    };

    return (
        <div className="fade-in">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-extrabold text-slate-900">Engagement Dashboard</h2>
                <button
                    onClick={onStartNewAudit}
                    className="bg-indigo-600 text-white font-bold py-2.5 px-5 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                    + Start New Audit
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                <OverallScoreChart reports={reports} />
                <MaturityDistributionChart reports={reports} />
                <CommonRecommendationsChart reports={reports} />
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold text-gray-800">All Audit Results</h3>
                    <div>
                        <label htmlFor="filter" className="sr-only">Filter by maturity</label>
                        <select
                            id="filter"
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            className="bg-white border border-slate-300 rounded-md shadow-sm px-3 py-2 text-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                        >
                            <option>All</option>
                            <option>Exemplary</option>
                            <option>Proficient</option>
                            <option>Developing</option>
                            <option>Emerging</option>
                        </select>
                    </div>
                </div>
                 <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                    <button onClick={() => handleSort('districtName')} className="flex items-center gap-2">District Name <SortIcon columnKey="districtName" /></button>
                                </th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                    <button onClick={() => handleSort('overallScore')} className="flex items-center gap-2">Overall Score <SortIcon columnKey="overallScore" /></button>
                                </th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Maturity Level</th>
                                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                    <button onClick={() => handleSort('date')} className="flex items-center gap-2">Date <SortIcon columnKey="date" /></button>
                                </th>
                                <th className="relative px-4 py-3"><span className="sr-only">View</span></th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                            {sortedAndFilteredReports.length > 0 ? sortedAndFilteredReports.map((report, idx) => (
                                <tr key={idx} className="hover:bg-slate-50">
                                    <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-slate-800">{report.districtInfo.districtName}</td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm font-bold text-slate-800">{report.overallScore}%</td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm">
                                        <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${getMaturityColor(report.maturityLevel)}`}>
                                            {report.maturityLevel}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4 whitespace-nowrap text-sm text-slate-500">{report.districtInfo.date}</td>
                                    <td className="px-4 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button onClick={() => onViewReport(report)} className="text-indigo-600 hover:text-indigo-900">View Report</button>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={5} className="text-center py-10 text-slate-500">
                                        No reports found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                 </div>
            </div>
        </div>
    );
}

const IntroScreen: React.FC<{ onStart: () => void; onAnswerChange: (id: string, value: string) => void; answers: Answers }> = ({ onStart, onAnswerChange, answers }) => {
    const infoSection = AUDIT_DATA.sections.find(s => s.id === 'districtInfo');
    const isReady = infoSection?.questions.every(q => !!answers[q.id]);

    return (
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg fade-in">
            <div className="text-center">
                <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Community Engagement Audit</h2>
                <p className="text-slate-600 mb-8">This tool assesses the current state of a school district's community engagement practices to generate a detailed report with scores and recommendations.</p>
            </div>
            
            <div className="bg-slate-50 p-6 rounded-lg border border-slate-200">
                <h3 className="text-lg font-bold text-slate-800 mb-4">District Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {infoSection?.questions.map(q => (
                        <div key={q.id} className={q.id === 'districtName' ? 'md:col-span-2' : ''}>
                            <label htmlFor={q.id} className="block text-sm font-medium text-slate-700">{q.text}</label>
                            <input
                                type={q.type === QuestionType.Date ? 'date' : 'text'}
                                id={q.id}
                                value={(answers[q.id] as string) || ''}
                                onChange={(e) => onAnswerChange(q.id, e.target.value)}
                                className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-8">
                 <button
                    onClick={onStart}
                    disabled={!isReady}
                    className="w-full bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-slate-400 disabled:cursor-not-allowed"
                >
                    {isReady ? 'Start Audit' : 'Please complete all fields'}
                </button>
            </div>
        </div>
    );
};

const CheckmarkIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
    </svg>
);

const SidebarNav: React.FC<{
    sections: Section[];
    currentIndex: number;
    onNavClick: (index: number) => void;
    answers: Answers;
}> = ({ sections, currentIndex, onNavClick, answers }) => {

    const isSectionComplete = useCallback((section: Section) => {
        return section.questions.every(q => {
            const answer = answers[q.id];
            if (q.type === QuestionType.Checkbox) {
                return Array.isArray(answer) && answer.length > 0;
            }
             if (q.type === QuestionType.RadioGrid || q.type === QuestionType.PercentageGroup) {
                return typeof answer === 'object' && answer !== null && Object.values(answer).every(val => val !== undefined && val !== '');
            }
            return answer !== undefined && answer !== null && answer !== '';
        });
    }, [answers]);

    const auditSections = useMemo(() => sections.filter(s => s.id !== 'districtInfo'), [sections]);

    const totalAnswered = useMemo(() => {
        return auditSections.reduce((count, section) => {
            return count + section.questions.filter(q => {
                const answer = answers[q.id];
                return answer !== undefined && answer !== null && answer !== '';
            }).length;
        }, 0);
    }, [answers, auditSections]);

    const totalQuestions = useMemo(() => {
        return auditSections.reduce((count, section) => count + section.questions.length, 0);
    }, [auditSections]);
    
    const progress = totalQuestions > 0 ? Math.round((totalAnswered / totalQuestions) * 100) : 0;

    return (
        <aside className="w-full md:w-64 lg:w-72 flex-shrink-0">
            <div className="bg-white p-4 rounded-xl shadow-lg sticky top-8">
                <div className="px-3 pb-3">
                    <h3 className="font-bold text-slate-800">Audit Progress</h3>
                     <div className="flex items-center gap-2 mt-2">
                        <div className="w-full bg-slate-200 rounded-full h-2">
                            <div className="bg-indigo-600 h-2 rounded-full" style={{width: `${progress}%`}}></div>
                        </div>
                        <span className="text-xs font-semibold text-slate-600">{progress}%</span>
                    </div>
                </div>

                <nav className="space-y-1">
                    {sections.map((section, index) => {
                        const isActive = index === currentIndex;
                        const isComplete = isSectionComplete(section);
                        
                        if (section.id === 'districtInfo') return null;

                        return (
                            <button
                                key={section.id}
                                onClick={() => onNavClick(index)}
                                className={`w-full text-left flex items-center gap-3 p-3 rounded-lg text-sm transition-colors duration-200 ${
                                    isActive 
                                        ? 'bg-indigo-100 text-indigo-700 font-bold' 
                                        : 'text-slate-600 hover:bg-slate-100 font-medium'
                                }`}
                            >
                                <div className={`flex-shrink-0 h-5 w-5 rounded-full flex items-center justify-center text-xs font-bold ${isActive ? 'bg-indigo-600 text-white' : isComplete ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-500'}`}>
                                    {isComplete && !isActive ? <CheckmarkIcon className="h-3 w-3" /> : (index)}
                                </div>
                                <span className="flex-1">{section.title}</span>
                            </button>
                        );
                    })}
                </nav>
            </div>
        </aside>
    );
}

const AuditScreen: React.FC<{
    section: Section;
    onAnswerChange: (questionId: string, value: any) => void;
    onNoteChange: (questionId: string, value: string) => void;
    answers: Answers;
    notes: Notes;
}> = ({ section, onAnswerChange, onNoteChange, answers, notes }) => {
    return (
        <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg fade-in">
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6 rounded-r-lg">
                <div className="flex">
                    <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.21 3.03-1.742 3.03H4.42c-1.532 0-2.492-1.696-1.742-3.03l5.58-9.92zM10 13a1 1 0 110-2 1 1 0 010 2zm-1-8a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <div className="ml-3">
                        <p className="text-sm text-yellow-700">
                            This is a sample audit showing 4 questions per category. The full audit contains more questions.
                        </p>
                    </div>
                </div>
            </div>

            <h2 className="text-2xl font-extrabold text-slate-900 mb-1">{section.title}</h2>
            {section.description && <p className="text-slate-600 mb-8">{section.description}</p>}
            
            <div className="space-y-10">
                {section.questions.map(q => <QuestionRenderer key={q.id} question={q} onAnswerChange={onAnswerChange} onNoteChange={onNoteChange} answer={answers[q.id]} note={notes[`${q.id}_note`]} />)}
            </div>
        </div>
    );
};

const AuditFooter: React.FC<{
    onNext: () => void;
    onPrev: () => void;
    onSubmit: () => void;
    isFirst: boolean;
    isLast: boolean;
}> = ({ onNext, onPrev, onSubmit, isFirst, isLast }) => {
    return (
        <div className="mt-6 flex justify-between items-center bg-white p-4 rounded-xl shadow-lg">
            <button
                onClick={onPrev}
                disabled={isFirst}
                className="bg-slate-200 text-slate-700 font-bold py-2 px-6 rounded-lg hover:bg-slate-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
                Previous
            </button>
            {isLast ? (
                <button onClick={onSubmit} className="bg-emerald-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-emerald-600 transition-colors">
                    Submit & View Report
                </button>
            ) : (
                <button onClick={onNext} className="bg-indigo-600 text-white font-bold py-2 px-6 rounded-lg hover:bg-indigo-700 transition-colors">
                    Next
                </button>
            )}
        </div>
    )
}

const QuestionRenderer: React.FC<{
    question: Question;
    onAnswerChange: (id: string, value: any) => void;
    onNoteChange: (id: string, value: string) => void;
    answer: any;
    note: string;
}> = ({ question, onAnswerChange, onNoteChange, answer, note }) => {
    const renderQuestionType = () => {
        switch(question.type) {
            case QuestionType.Radio:
                return (
                    <div className="space-y-2 mt-4">
                        {question.options?.map(opt => (
                            <label key={opt.value} className={`flex items-center p-3 rounded-lg border-2 cursor-pointer transition-colors ${answer === opt.value ? 'bg-indigo-50 border-indigo-500' : 'bg-white border-slate-200 hover:border-slate-300'}`}>
                                <input
                                    type="radio"
                                    name={question.id}
                                    value={opt.value}
                                    checked={answer === opt.value}
                                    onChange={() => onAnswerChange(question.id, opt.value)}
                                    className="h-4 w-4 text-indigo-600 border-gray-300 focus:ring-indigo-500"
                                />
                                <span className="ml-3 text-slate-700 font-medium">{opt.label}</span>
                            </label>
                        ))}
                    </div>
                );
             case QuestionType.Checkbox:
                const currentAnswers = useMemo(() => new Set(answer as number[] || []), [answer]);
                const handleCheckboxChange = (value: number) => {
                    const newAnswers = new Set(currentAnswers);
                    if (newAnswers.has(value)) {
                        newAnswers.delete(value);
                    } else {
                        newAnswers.add(value);
                    }
                    onAnswerChange(question.id, Array.from(newAnswers));
                };
                return (
                    <div className="space-y-2 mt-4">
                        {question.options?.map(opt => {
                             const isChecked = currentAnswers.has(opt.value);
                             return (
                                <label key={opt.value} className={`flex items-center p-3 rounded-lg border-2 cursor-pointer transition-colors ${isChecked ? 'bg-indigo-50 border-indigo-500' : 'bg-white border-slate-200 hover:border-slate-300'}`}>
                                    <input
                                        type="checkbox"
                                        name={question.id}
                                        value={opt.value}
                                        checked={isChecked}
                                        onChange={() => handleCheckboxChange(opt.value)}
                                        className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                                    />
                                    <span className="ml-3 text-slate-700 font-medium">{opt.label}</span>
                                </label>
                             );
                        })}
                    </div>
                );
            case QuestionType.Text:
                 return (
                    <div className="mt-2">
                         <input
                            type="text"
                            id={question.id}
                            value={(answer as string) || ''}
                            onChange={(e) => onAnswerChange(question.id, e.target.value)}
                            className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        />
                    </div>
                 );
            case QuestionType.RadioGrid:
                const gridAnswer = answer || {};
                return (
                     <div className="overflow-x-auto mt-4 -mx-4">
                        <table className="min-w-full divide-y divide-slate-200">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider"></th>
                                    {question.options?.map(opt => (
                                        <th key={opt.value} className="px-4 py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">{opt.label}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-slate-200">
                                {question.subQuestions?.map(subQ => (
                                    <tr key={subQ.id} className="hover:bg-slate-50">
                                        <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-slate-800">{subQ.label}</td>
                                        {question.options?.map(opt => (
                                            <td key={opt.value} className="px-4 py-4 text-center">
                                                <input
                                                    type="radio"
                                                    name={`${question.id}-${subQ.id}`}
                                                    value={opt.value}
                                                    checked={gridAnswer[subQ.id] === opt.value}
                                                    onChange={() => onAnswerChange(question.id, {...gridAnswer, [subQ.id]: opt.value})}
                                                    className="h-5 w-5 text-indigo-600 border-gray-300 focus:ring-indigo-500"
                                                />
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                );
            case QuestionType.PercentageGroup:
                const groupAnswer = answer || {};
                const total = useMemo(() => Object.values(groupAnswer).reduce((sum: number, val: any) => sum + (parseInt(val, 10) || 0), 0), [groupAnswer]);
                return (
                    <div className="space-y-4 mt-4 p-4 border rounded-lg bg-slate-50">
                        {question.subQuestions?.map(subQ => (
                            <div key={subQ.id}>
                                <label className="block text-sm font-medium text-slate-700">{subQ.label}</label>
                                <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={groupAnswer[subQ.id] || ''}
                                    onChange={(e) => onAnswerChange(question.id, {...groupAnswer, [subQ.id]: e.target.value})}
                                    className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                                />
                            </div>
                        ))}
                         <div className={`text-right font-bold ${total === 100 ? 'text-emerald-600' : 'text-rose-600'}`}>
                            Total: {total}% {total !== 100 && "(must be 100%)"}
                        </div>
                    </div>
                );
            default:
                return null;
        }
    }
    
    return (
        <div className="border-t border-slate-100 pt-6">
            <p className="font-bold text-lg text-slate-800">{question.text}</p>
            {renderQuestionType()}
            <div className="mt-6">
                <label className="text-sm font-medium text-slate-600">{question.noteLabel || 'Interviewer Notes'}</label>
                <textarea
                    value={note || ''}
                    onChange={(e) => onNoteChange(question.id, e.target.value)}
                    rows={2}
                    className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                ></textarea>
            </div>
        </div>
    )
}


const ReportScreen: React.FC<{ data: ReportData, onBack: () => void; }> = ({ data, onBack }) => {
    const getMaturityColor = () => {
        switch(data.maturityLevel) {
            case 'Exemplary': return 'text-emerald-700 bg-emerald-100 border-emerald-300';
            case 'Proficient': return 'text-sky-700 bg-sky-100 border-sky-300';
            case 'Developing': return 'text-amber-700 bg-amber-100 border-amber-300';
            case 'Emerging': return 'text-rose-700 bg-rose-100 border-rose-300';
            default: return 'text-slate-700 bg-slate-100 border-slate-300';
        }
    }
    const getPriorityColor = (priority: string) => {
        switch(priority) {
            case 'CRITICAL': return 'bg-rose-100 text-rose-800';
            case 'HIGH': return 'bg-amber-100 text-amber-800';
            case 'MEDIUM': return 'bg-sky-100 text-sky-800';
            default: return 'bg-slate-100 text-slate-800';
        }
    }
    
    const handlePrint = () => {
        window.print();
    };

    const handleDownloadCSV = () => {
        const headers = ['Section', 'Question ID', 'Question Text', 'Answer', 'Notes'];
        
        const allQuestions = AUDIT_DATA.sections.flatMap(s => s.questions.map(q => ({...q, sectionTitle: s.title})));

        const rows = allQuestions.map(q => {
            const answer = data.answers[q.id];
            const note = data.notes[`${q.id}_note`] || '';
            let formattedAnswer = '';

            if (answer !== undefined && answer !== null) {
                 if (Array.isArray(answer)) { // Checkbox
                    formattedAnswer = answer.map(val => q.options?.find(opt => opt.value === val)?.label).join(', ');
                } else if (typeof answer === 'object') { // RadioGrid, PercentageGroup
                    formattedAnswer = Object.entries(answer).map(([key, val]) => `${key}: ${val}`).join('; ');
                } else if (q.options) { // Radio
                    formattedAnswer = q.options.find(opt => opt.value === answer)?.label || String(answer);
                } else {
                    formattedAnswer = String(answer);
                }
            }

            return [q.sectionTitle, q.id, q.text, formattedAnswer, note].map(str => `"${String(str).replace(/"/g, '""')}"`).join(',');
        });

        const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `${data.districtInfo.districtName}_Audit_Report.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="fade-in">
             <div className="flex justify-between items-center mb-6 print-hide">
                 <button onClick={onBack} className="text-sm font-semibold text-indigo-600 hover:text-indigo-800">
                    &larr; Back to Dashboard
                </button>
                <div className="flex gap-2">
                     <button onClick={handleDownloadCSV} className="bg-emerald-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-emerald-700 transition-colors text-sm">Download CSV</button>
                     <button onClick={handlePrint} className="bg-sky-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-sky-700 transition-colors text-sm">Print Report</button>
                </div>
            </div>

            <div className="max-w-6xl mx-auto bg-white p-6 md:p-10 rounded-xl shadow-lg printable-area">
                <div className="border-b border-slate-200 pb-6 mb-8">
                    <h2 className="text-4xl font-extrabold text-slate-900">{data.districtInfo.districtName}</h2>
                    <p className="mt-2 text-slate-500">A comprehensive analysis of community engagement maturity.</p>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-10">
                    <div className="lg:col-span-2 text-center p-6 bg-slate-50 rounded-xl border border-slate-200 flex flex-col justify-center">
                        <p className="text-sm text-slate-500 uppercase font-semibold tracking-wider">Overall Score</p>
                        <p className="text-7xl font-bold text-indigo-600 my-2">{data.overallScore}<span className="text-4xl text-slate-400">%</span></p>
                        <p className={`px-4 py-1.5 inline-block rounded-full font-semibold text-lg border ${getMaturityColor()}`}>{data.maturityLevel}</p>
                    </div>
                    <div className="lg:col-span-3 p-6 bg-slate-50 rounded-xl border border-slate-200">
                        <h3 className="text-xl font-bold text-slate-800 mb-3">{data.maturityLevel} Characteristics</h3>
                        <ul className="list-disc list-inside space-y-2 text-slate-600">
                            {data.maturityCharacteristics.map((char, index) => <li key={index}>{char}</li>)}
                        </ul>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="mb-8 lg:mb-0">
                        <ReportChart data={data.categoryScores} />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-slate-800 mb-4">Priority Recommendations</h3>
                        <div className="space-y-4">
                            {data.recommendations.map((rec, index) => (
                                <div key={index} className="p-5 border border-slate-200 rounded-lg bg-white shadow-sm">
                                    <div className="flex items-start space-x-3">
                                        <span className={`mt-1 px-2.5 py-0.5 text-xs font-semibold rounded-full ${getPriorityColor(rec.priority)}`}>{rec.priority}</span>
                                        <div>
                                            <h4 className="text-md font-semibold text-slate-900">{rec.title}</h4>
                                            <p className="text-slate-600 mt-1 text-sm">{rec.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                 <div className="mt-12 text-center print-hide">
                    <button onClick={onBack} className="bg-slate-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-slate-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500">
                        Back to Dashboard
                    </button>
                </div>
            </div>
        </div>
    );
};

export default App;