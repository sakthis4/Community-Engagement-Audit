
// NOTE: Recharts is not available in this environment.
// This is a placeholder component that renders the data as text.
// In a real environment with Recharts, this would be a bar chart.

import React from 'react';
import type { CategoryScore } from '../types';

interface ReportChartProps {
  data: CategoryScore[];
}

const getBarColor = (percentage: number) => {
    if (percentage >= 86) return 'bg-emerald-500';
    if (percentage >= 66) return 'bg-sky-500';
    if (percentage >= 41) return 'bg-yellow-500';
    return 'bg-red-500';
}

const ReportChart: React.FC<ReportChartProps> = ({ data }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-full">
      <h3 className="text-lg font-bold text-gray-800 mb-4">Category Scores</h3>
      <div className="space-y-4">
        {data.map((entry) => (
          <div key={entry.id}>
            <div className="flex justify-between items-center mb-1">
              <p className="text-sm font-medium text-gray-600">{entry.title}</p>
              <p className="text-sm font-bold text-gray-800">{entry.percentage}%</p>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className={`${getBarColor(entry.percentage)} h-4 rounded-full transition-all duration-500`}
                style={{ width: `${entry.percentage}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReportChart;
