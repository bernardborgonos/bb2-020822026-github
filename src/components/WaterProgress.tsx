import React from 'react';
import { motion } from 'motion/react';
import { Droplet, Trophy, Sparkles, Target, Activity } from 'lucide-react';
import { UserSettings, formatVolume } from '../types';

interface WaterProgressProps {
  totalMlToday: number;
  settings: UserSettings;
  logCountToday: number;
}

export const WaterProgress: React.FC<WaterProgressProps> = ({
  totalMlToday,
  settings,
  logCountToday,
}) => {
  const goalMl = settings.dailyGoalMl || 2500;
  const percentage = Math.min(Math.round((totalMlToday / goalMl) * 100), 100);
  const remainingMl = Math.max(0, goalMl - totalMlToday);
  const isGoalAchieved = totalMlToday >= goalMl;

  // SVG Ring calculations
  const radius = 95;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="bg-white rounded-[40px] p-8 sm:p-10 shadow-sm border border-slate-100 relative overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10">
        {/* Ring Progress Display */}
        <div className="flex flex-col items-center">
          <h2 className="text-slate-400 uppercase tracking-widest text-xs font-bold mb-6">
            Daily Hydration Progress
          </h2>

          <div className="relative w-64 h-64 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              {/* Background Circle */}
              <circle
                cx="128"
                cy="128"
                r={radius}
                className="text-slate-100 stroke-current"
                strokeWidth="20"
                fill="transparent"
              />
              {/* Progress Circle */}
              <motion.circle
                cx="128"
                cy="128"
                r={radius}
                className="text-blue-600 stroke-current"
                strokeWidth="20"
                strokeLinecap="round"
                fill="transparent"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              />
            </svg>

            {/* Center Content */}
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className="text-5xl font-black text-slate-800 tracking-tight">
                {formatVolume(totalMlToday, settings.unit).split(' ')[0]}
              </span>
              <span className="text-slate-400 font-bold uppercase text-xs mt-0.5 tracking-wider">
                {settings.unit} Intake
              </span>
            </div>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="flex-1 w-full space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-xl font-bold text-slate-800">Hydration Status</h3>
              <p className="text-xs text-slate-400 font-medium mt-0.5">
                Keep your body energized and hydrated throughout the day.
              </p>
            </div>
            {isGoalAchieved && (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100">
                <Trophy className="w-3.5 h-3.5 text-emerald-500" /> Goal Reached!
              </span>
            )}
          </div>

          {/* Metric Cards Grid */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-center">
              <p className="text-2xl font-bold text-slate-800">
                {formatVolume(goalMl, settings.unit)}
              </p>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">
                Daily Target
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-center">
              <p className="text-2xl font-bold text-blue-600">{percentage}%</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">
                Completed
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-center">
              <p className="text-2xl font-bold text-slate-800">
                {formatVolume(remainingMl, settings.unit)}
              </p>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-1">
                Remaining
              </p>
            </div>
          </div>

          {/* Progress Bar or Celebration */}
          {isGoalAchieved ? (
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 text-blue-700 text-xs font-medium flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-blue-600 shrink-0" />
              <div>
                <strong className="font-bold block">Goal Completed!</strong>
                Great job staying consistent with your daily hydration intake.
              </div>
            </div>
          ) : (
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs text-slate-400 font-semibold">
                <span>Progress</span>
                <span>{percentage}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-blue-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

