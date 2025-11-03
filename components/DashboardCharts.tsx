import React, { useMemo } from 'react';
import type { ReportData } from '../types';

const getMaturityColor = (level: string) => {
    switch(level) {
        case 'Exemplary': return { bg: 'bg-emerald-500', text: 'text-emerald-500', border: 'border-emerald-500' };
        case 'Proficient': return { bg: 'bg-sky-500', text: 'text-sky-500', border: 'border-sky-500' };
        case 'Developing': return { bg: 'bg-yellow-500', text: 'text-yellow-500', border: 'border-yellow-500' };
        case 'Emerging': return { bg: 'bg-red-500', text: 'text-red-500', border: 'border-red-500' };
        default: return { bg: 'bg-slate-500', text: 'text-slate-500', border: 'border-slate-500' };
    }
}

export const OverallScoreChart: React.FC<{ reports: ReportData[] }> = ({ reports }) => {
    const averageScore = useMemo(() => {
        if (reports.length === 0) return 0;
        const total = reports.reduce((sum, r) => sum + r.overallScore, 0);
        return Math.round(total / reports.length);
    }, [reports]);

    const circumference = 2 * Math.PI * 54; // 2 * pi * radius
    const offset = circumference - (averageScore / 100) * circumference;

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center justify-center h-full">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Average Score</h3>
            <div className="relative w-40 h-40">
                <svg className="w-full h-full" viewBox="0 0 120 120">
                    <circle
                        className="text-slate-200"
                        strokeWidth="12"
                        stroke="currentColor"
                        fill="transparent"
                        r="54"
                        cx="60"
                        cy="60"
                    />
                    <circle
                        className="text-indigo-600"
                        strokeWidth="12"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        stroke="currentColor"
                        fill="transparent"
                        r="54"
                        cx="60"
                        cy="60"
                        transform="rotate(-90 60 60)"
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-4xl font-extrabold text-indigo-600">{averageScore}</span>
                    <span className="text-2xl font-bold text-slate-400 -mt-2">%</span>
                </div>
            </div>
            <p className="mt-4 text-sm text-slate-500">Across {reports.length} audits</p>
        </div>
    );
};

export const MaturityDistributionChart: React.FC<{ reports: ReportData[] }> = ({ reports }) => {
    const distribution = useMemo(() => {
        const counts = { 'Exemplary': 0, 'Proficient': 0, 'Developing': 0, 'Emerging': 0 };
        reports.forEach(r => {
            if (r.maturityLevel in counts) {
                counts[r.maturityLevel]++;
            }
        });
        return Object.entries(counts)
            .map(([level, count]) => ({ level, count, percentage: reports.length > 0 ? Math.round((count / reports.length) * 100) : 0}))
            .filter(item => item.count > 0);
    }, [reports]);

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg h-full">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Maturity Distribution</h3>
            {/* This is a placeholder for a real donut chart */}
            <div className="space-y-3 mt-6">
                {distribution.map(({ level, percentage }) => (
                     <div key={level} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                           <span className={`h-4 w-4 rounded ${getMaturityColor(level).bg}`}></span>
                           <span className="font-semibold text-slate-700">{level}</span>
                        </div>
                        <span className="font-bold text-slate-800">{percentage}%</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export const CommonRecommendationsChart: React.FC<{ reports: ReportData[] }> = ({ reports }) => {
    const recommendations = useMemo(() => {
        const counts: Record<string, number> = {};
        reports.flatMap(r => r.recommendations).forEach(rec => {
            counts[rec.title] = (counts[rec.title] || 0) + 1;
        });
        return Object.entries(counts)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 5);
    }, [reports]);

    return (
        <div className="bg-white p-6 rounded-xl shadow-lg h-full">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Top 5 Common Recommendations</h3>
             <div className="space-y-4">
                {recommendations.map(([title, count]) => (
                    <div key={title}>
                        <div className="flex justify-between items-center mb-1">
                            <p className="text-sm font-medium text-gray-600 truncate pr-4">{title}</p>
                            <p className="text-sm font-bold text-gray-800">{count} {count > 1 ? 'districts' : 'district'}</p>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div
                                className="bg-sky-500 h-2.5 rounded-full"
                                style={{ width: `${(count / reports.length) * 100}%` }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
