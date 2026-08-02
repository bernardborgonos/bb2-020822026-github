import React from 'react';
import { BarChart2, Award } from 'lucide-react';
import { WaterLog, UserSettings, formatVolume } from '../types';

interface WeeklyChartProps {
  logs: WaterLog[];
  settings: UserSettings;
}

export const WeeklyChart: React.FC<WeeklyChartProps> = ({ logs, settings }) => {
  const goalMl = settings.dailyGoalMl || 2500;

  const last7Days = Array.from({ length: 7 }).map((_, index) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - index));
    const dateStr = d.toISOString().split('T')[0];
    const dayLabel = d.toLocaleDateString([], { weekday: 'short' });

    const dayTotalMl = logs
      .filter((l) => l.dateStr === dateStr)
      .reduce((sum, l) => sum + l.amountMl, 0);

    return {
      dateStr,
      dayLabel,
      totalMl: dayTotalMl,
      percentage: Math.min(Math.round((dayTotalMl / goalMl) * 100), 120),
      isGoalReached: dayTotalMl >= goalMl,
    };
  });

  const totalWeeklyMl = last7Days.reduce((acc, curr) => acc + curr.totalMl, 0);
  const averageDailyMl = Math.round(totalWeeklyMl / 7);
  const goalsReachedCount = last7Days.filter((d) => d.isGoalReached).length;

  return (
    <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-blue-600" />
            <span>Weekly Trends</span>
          </h3>
          <p className="text-xs text-slate-400 font-medium">7-Day activity breakdown</p>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 font-medium">
            Avg: <strong className="text-blue-600 font-bold">{formatVolume(averageDailyMl, settings.unit)}</strong>/day
          </span>
          <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 font-bold flex items-center gap-1 border border-blue-100">
            <Award className="w-3.5 h-3.5 text-blue-600" />
            {goalsReachedCount}/7 Met
          </span>
        </div>
      </div>

      {/* 7-Day Bar Chart */}
      <div className="pt-4 pb-2">
        <div className="h-44 flex items-end justify-between gap-3 px-2">
          {last7Days.map((day) => {
            const heightPercent = Math.max(Math.min((day.totalMl / (goalMl * 1.2)) * 100, 100), 8);
            return (
              <div key={day.dateStr} className="flex-1 flex flex-col items-center gap-2 group relative">
                {/* Tooltip on hover */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-10 bg-slate-800 text-white text-[10px] py-1 px-2.5 rounded-lg shadow-md pointer-events-none whitespace-nowrap z-20 font-medium">
                  {formatVolume(day.totalMl, settings.unit)} ({Math.round((day.totalMl / goalMl) * 100)}%)
                </div>

                {/* Bar */}
                <div className="w-full bg-slate-50 rounded-2xl h-full flex items-end overflow-hidden border border-slate-100 p-1">
                  <div
                    className={`w-full rounded-xl transition-all duration-700 ${
                      day.isGoalReached
                        ? 'bg-blue-600'
                        : day.totalMl > 0
                        ? 'bg-blue-400'
                        : 'bg-slate-200/60'
                    }`}
                    style={{ height: `${heightPercent}%` }}
                  />
                </div>

                {/* Day Label */}
                <span className={`text-xs font-bold ${day.dateStr === new Date().toISOString().split('T')[0] ? 'text-blue-600' : 'text-slate-400'}`}>
                  {day.dayLabel}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

