import React, { useState, useEffect } from 'react';
import { Bell, Lightbulb, CheckCircle, Play, Pause, RotateCcw } from 'lucide-react';

export const HydrationTips: React.FC = () => {
  const [reminderMinutes, setReminderMinutes] = useState<number>(45);
  const [secondsLeft, setSecondsLeft] = useState<number>(45 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [timerAlert, setTimerAlert] = useState<boolean>(false);

  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && secondsLeft > 0) {
      interval = setInterval(() => {
        setSecondsLeft((prev) => prev - 1);
      }, 1000);
    } else if (secondsLeft === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      setTimerAlert(true);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, secondsLeft]);

  const handleStartTimer = () => {
    setSecondsLeft(reminderMinutes * 60);
    setIsTimerRunning(true);
    setTimerAlert(false);
  };

  const handlePauseTimer = () => {
    setIsTimerRunning(!isTimerRunning);
  };

  const handleResetTimer = () => {
    setIsTimerRunning(false);
    setSecondsLeft(reminderMinutes * 60);
    setTimerAlert(false);
  };

  const formatTimer = (totalSecs: number) => {
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 space-y-5">
      {/* Reminder Timer Box */}
      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-blue-600" />
            <h4 className="text-sm font-bold text-slate-800">Hydration Reminder</h4>
          </div>
          <span className="text-xs font-mono font-bold px-3 py-1 rounded-xl bg-white text-blue-600 border border-slate-200">
            {formatTimer(secondsLeft)}
          </span>
        </div>

        {timerAlert && (
          <div className="mb-3 p-3 bg-blue-50 border border-blue-200 rounded-xl text-blue-800 text-xs font-medium flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-blue-600 shrink-0" />
            <span>Time to take a sip of water! Stay refreshed.</span>
          </div>
        )}

        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400 font-bold uppercase">Interval:</span>
            {[30, 45, 60].map((mins) => (
              <button
                key={mins}
                onClick={() => {
                  setReminderMinutes(mins);
                  setSecondsLeft(mins * 60);
                  setIsTimerRunning(false);
                  setTimerAlert(false);
                }}
                className={`text-xs px-2.5 py-1 rounded-lg font-bold transition-colors ${
                  reminderMinutes === mins
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {mins}m
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={isTimerRunning ? handlePauseTimer : handleStartTimer}
              className="p-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition-colors"
              title={isTimerRunning ? 'Pause timer' : 'Start timer'}
            >
              {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              onClick={handleResetTimer}
              className="p-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 transition-colors"
              title="Reset timer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Daily Hydration Knowledge Cards */}
      <div>
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2 mb-3">
          <Lightbulb className="w-4 h-4 text-amber-500" />
          <span>Hydration Best Practices</span>
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-slate-600">
            <strong className="text-slate-800 font-bold block mb-1">Morning Kickstart</strong>
            Drink a glass of water right after waking up to reactivate metabolism and flush toxins.
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-slate-600">
            <strong className="text-slate-800 font-bold block mb-1">Pre-Meal Hydration</strong>
            Drink water 30 minutes before meals to optimize digestive health.
          </div>
        </div>
      </div>
    </div>
  );
};

