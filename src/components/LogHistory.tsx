import React from 'react';
import { Trash2, Clock, History, Coffee, CupSoda, Droplet, Sparkles, Citrus, GlassWater } from 'lucide-react';
import { WaterLog, VolumeUnit, BEVERAGE_CONFIG, formatVolume } from '../types';

interface LogHistoryProps {
  logs: WaterLog[];
  onDeleteLog: (logId: string) => void;
  unit: VolumeUnit;
}

export const LogHistory: React.FC<LogHistoryProps> = ({ logs, onDeleteLog, unit }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'sparkling':
        return <Sparkles className="w-4 h-4 text-blue-500" />;
      case 'tea':
        return <CupSoda className="w-4 h-4 text-emerald-600" />;
      case 'coffee':
        return <Coffee className="w-4 h-4 text-amber-600" />;
      case 'juice':
        return <Citrus className="w-4 h-4 text-orange-500" />;
      case 'other':
        return <GlassWater className="w-4 h-4 text-indigo-500" />;
      default:
        return <Droplet className="w-4 h-4 text-blue-600" />;
    }
  };

  const formatTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return 'Just now';
    }
  };

  return (
    <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
          <History className="w-4 h-4 text-blue-600" />
          <span>Today's Activity</span>
        </h3>
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-600">
          {logs.length} {logs.length === 1 ? 'Entry' : 'Entries'}
        </span>
      </div>

      {logs.length === 0 ? (
        <div className="py-10 text-center text-slate-400 space-y-2">
          <Droplet className="w-8 h-8 text-slate-300 mx-auto" />
          <p className="text-xs font-semibold">No water logs recorded today yet.</p>
          <p className="text-[11px] text-slate-400">Tap one of the quick presets to log your first drink!</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
          {logs.map((log) => {
            const config = BEVERAGE_CONFIG[log.type] || BEVERAGE_CONFIG.water;
            return (
              <div
                key={log.id}
                className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition-colors group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shrink-0" />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-800">
                        {config.name}
                      </span>
                      {log.note && (
                        <span className="text-xs text-slate-400 italic">"{log.note}"</span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-right">
                  <div>
                    <span className="block font-bold text-slate-800 text-sm">
                      +{formatVolume(log.amountMl, unit)}
                    </span>
                    <span className="block text-[10px] text-slate-400 uppercase font-semibold">
                      {formatTime(log.timestamp)}
                    </span>
                  </div>
                  <button
                    onClick={() => onDeleteLog(log.id)}
                    title="Delete entry"
                    className="p-1.5 rounded-lg text-slate-300 hover:text-rose-500 hover:bg-rose-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

