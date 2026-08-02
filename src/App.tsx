import React, { useState, useEffect, useMemo } from 'react';
import { User } from 'firebase/auth';
import { 
  initAuth, 
  subscribeToWaterLogs, 
  addWaterLog, 
  removeWaterLog, 
  saveUserSettings, 
  loadLocalUserSettings 
} from './firebase';
import { WaterLog, UserSettings, BeverageType, VolumeUnit, formatVolume, ML_TO_OZ, OZ_TO_ML } from './types';
import { Navbar } from './components/Navbar';
import { WaterProgress } from './components/WaterProgress';
import { QuickAdd } from './components/QuickAdd';
import { LogHistory } from './components/LogHistory';
import { WeeklyChart } from './components/WeeklyChart';
import { HydrationTips } from './components/HydrationTips';
import { GithubPagesInfo } from './components/GithubPagesInfo';
import { Settings as SettingsIcon, Save, X, RefreshCcw, Heart, CheckCircle } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [logs, setLogs] = useState<WaterLog[]>([]);
  const [settings, setSettings] = useState<UserSettings>({
    uid: 'guest',
    dailyGoalMl: 2000,
    unit: 'ml',
  });
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isGithubModalOpen, setIsGithubModalOpen] = useState(false);
  
  // Settings Form State
  const [goalInput, setGoalInput] = useState<string>('2000');
  const [selectedUnit, setSelectedUnit] = useState<VolumeUnit>('ml');

  // Today Date string in YYYY-MM-DD
  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);

  // Initialize Auth & Subscribe to Firestore logs
  useEffect(() => {
    const unsubAuth = initAuth((currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        // Load initial local user settings
        const initialSettings = loadLocalUserSettings(currentUser.uid);
        setSettings(initialSettings);
        setGoalInput(
          initialSettings.unit === 'oz'
            ? Math.round(initialSettings.dailyGoalMl * ML_TO_OZ).toString()
            : initialSettings.dailyGoalMl.toString()
        );
        setSelectedUnit(initialSettings.unit);
      }
    });

    return () => unsubAuth();
  }, []);

  // Subscribe to real-time logs when user is loaded
  useEffect(() => {
    if (!user) return;
    const unsubLogs = subscribeToWaterLogs(user.uid, (updatedLogs) => {
      setLogs(updatedLogs);
    });
    return () => unsubLogs();
  }, [user]);

  // Today's logs
  const todayLogs = useMemo(() => {
    return logs.filter((l) => l.dateStr === todayStr);
  }, [logs, todayStr]);

  // Today's total intake in ML
  const todayTotalMl = useMemo(() => {
    return todayLogs.reduce((sum, l) => sum + l.amountMl, 0);
  }, [todayLogs]);

  // Calculate Streak Days (consecutive days including today/yesterday meeting target)
  const streakDays = useMemo(() => {
    if (!logs.length) return 0;
    const goal = settings.dailyGoalMl || 2000;
    let streak = 0;
    let checkDate = new Date();

    for (let i = 0; i < 30; i++) {
      const dateStr = checkDate.toISOString().split('T')[0];
      const dayTotal = logs
        .filter((l) => l.dateStr === dateStr)
        .reduce((sum, l) => sum + l.amountMl, 0);

      if (dayTotal >= goal) {
        streak++;
      } else if (i > 0) {
        // Break streak if a past day was missed
        break;
      }
      checkDate.setDate(checkDate.getDate() - 1);
    }
    return streak;
  }, [logs, settings.dailyGoalMl]);

  // Add Log Handler
  const handleAddLog = async (amountMl: number, type: BeverageType, note?: string) => {
    if (!user) return;
    const newLog = {
      amountMl,
      type,
      dateStr: todayStr,
      timestamp: new Date().toISOString(),
      note,
    };
    await addWaterLog(user.uid, newLog);
  };

  // Delete Log Handler
  const handleDeleteLog = async (logId: string) => {
    if (!user) return;
    await removeWaterLog(user.uid, logId);
  };

  // Update Settings Handler
  const handleUpdateSettings = async (newPartial: Partial<UserSettings>) => {
    if (!user) return;
    const updated = { ...settings, ...newPartial, uid: user.uid };
    setSettings(updated);
    await saveUserSettings(updated);
  };

  // Save Settings Form
  const handleSaveSettingsForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const parsed = parseFloat(goalInput);
    if (!parsed || parsed <= 0) return;

    const goalInMl = selectedUnit === 'oz' ? Math.round(parsed * OZ_TO_ML) : Math.round(parsed);

    const newSettings: UserSettings = {
      uid: user.uid,
      dailyGoalMl: goalInMl,
      unit: selectedUnit,
    };

    setSettings(newSettings);
    await saveUserSettings(newSettings);
    setIsSettingsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Navbar Header */}
      <Navbar
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        streakDays={streakDays}
        onOpenSettingsModal={() => {
          setGoalInput(
            settings.unit === 'oz'
              ? Math.round(settings.dailyGoalMl * ML_TO_OZ).toString()
              : settings.dailyGoalMl.toString()
          );
          setSelectedUnit(settings.unit);
          setIsSettingsModalOpen(true);
        }}
        onOpenGithubModal={() => setIsGithubModalOpen(true)}
        userId={user?.uid || 'guest'}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-6 md:p-8 space-y-8">
        {/* Visual Progress Dashboard */}
        <WaterProgress
          totalMlToday={todayTotalMl}
          settings={settings}
          logCountToday={todayLogs.length}
        />

        {/* Action & Tracking Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Quick Intake Logger */}
          <QuickAdd onAddLog={handleAddLog} unit={settings.unit} />

          {/* Today's Log Timeline */}
          <LogHistory
            logs={todayLogs}
            onDeleteLog={handleDeleteLog}
            unit={settings.unit}
          />
        </div>

        {/* Analytics & Reminder Helpers */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Weekly Bar Chart */}
          <WeeklyChart logs={logs} settings={settings} />

          {/* Hydration Tips & Timer */}
          <HydrationTips />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 px-6 text-center text-xs text-slate-400 space-y-2 mt-12">
        <div className="flex items-center justify-center gap-2 font-medium">
          <span className="text-slate-700 font-bold">github test</span>
          <span>•</span>
          <span className="text-blue-600 font-semibold">Google AI Studio App</span>
          <span>•</span>
          <span>Firebase Firestore Persistence</span>
        </div>
        <p className="text-slate-400">
          Designed for seamless static deployment on GitHub Pages & automated analysis by Google Jules AI.
        </p>
      </footer>

      {/* Goal Settings Modal */}
      {isSettingsModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-100 rounded-[32px] max-w-md w-full p-8 shadow-xl space-y-6 text-slate-800">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-base font-bold flex items-center gap-2 text-slate-800">
                <SettingsIcon className="w-5 h-5 text-blue-600" />
                <span>Adjust Hydration Target</span>
              </h3>
              <button
                onClick={() => setIsSettingsModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSettingsForm} className="space-y-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Measurement Unit
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedUnit('ml')}
                    className={`py-2.5 px-3 rounded-2xl border text-xs font-bold transition-all ${
                      selectedUnit === 'ml'
                        ? 'bg-blue-50 border-blue-200 text-blue-600'
                        : 'bg-slate-50 border-slate-100 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    Milliliters (ml)
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedUnit('oz')}
                    className={`py-2.5 px-3 rounded-2xl border text-xs font-bold transition-all ${
                      selectedUnit === 'oz'
                        ? 'bg-blue-50 border-blue-200 text-blue-600'
                        : 'bg-slate-50 border-slate-100 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    Fluid Ounces (oz)
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Daily Goal ({selectedUnit})
                </label>
                <input
                  type="number"
                  min="500"
                  max="10000"
                  value={goalInput}
                  onChange={(e) => setGoalInput(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-sm text-slate-800 font-medium focus:outline-none focus:border-blue-500"
                  required
                />
                <p className="text-xs text-slate-400 mt-1.5">
                  Standard recommended daily target is 2500 ml (~84 oz).
                </p>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsSettingsModalOpen(false)}
                  className="px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-xs font-bold text-white flex items-center gap-2 shadow-xs transition-colors"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Settings</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* GitHub Pages & Jules Information Modal */}
      <GithubPagesInfo
        isOpen={isGithubModalOpen}
        onClose={() => setIsGithubModalOpen(false)}
      />
    </div>
  );
}
