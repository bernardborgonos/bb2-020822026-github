import React from 'react';
import { Droplet, Github, Settings, Flame, RefreshCw } from 'lucide-react';
import { UserSettings, VolumeUnit } from '../types';

interface NavbarProps {
  settings: UserSettings;
  onUpdateSettings: (newSettings: Partial<UserSettings>) => void;
  streakDays: number;
  onOpenSettingsModal: () => void;
  onOpenGithubModal: () => void;
  userId: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  settings,
  onUpdateSettings,
  streakDays,
  onOpenSettingsModal,
  onOpenGithubModal,
}) => {
  const toggleUnit = () => {
    const nextUnit: VolumeUnit = settings.unit === 'ml' ? 'oz' : 'ml';
    onUpdateSettings({ unit: nextUnit });
  };

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 text-slate-800 px-6 py-4 shadow-xs">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
        {/* Brand logo & project name */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm">
            <Droplet className="w-5 h-5 fill-white text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-xl text-slate-800 tracking-tight leading-none">
                github test
              </h1>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-600 border border-blue-100">
                AI Studio Test App
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5 font-medium">Daily Hydration Tracker</p>
          </div>
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Streak Counter */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-xs font-semibold text-amber-600">
            <Flame className="w-4 h-4 fill-amber-500 text-amber-500" />
            <span>{streakDays} Day Streak</span>
          </div>

          {/* Unit Toggle Button */}
          <button
            onClick={toggleUnit}
            id="unit-toggle-btn"
            title="Switch unit between ml and oz"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-medium text-slate-700 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5 text-blue-600" />
            <span>Unit: <strong className="text-blue-600 uppercase font-bold">{settings.unit}</strong></span>
          </button>

          {/* Settings Trigger */}
          <button
            onClick={onOpenSettingsModal}
            id="settings-modal-btn"
            title="Adjust daily goal settings"
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 transition-colors"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* GitHub Pages & Jules Info Modal Trigger */}
          <button
            onClick={onOpenGithubModal}
            id="github-info-btn"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-bold text-white shadow-xs transition-all"
          >
            <Github className="w-4 h-4" />
            <span className="hidden md:inline">GitHub Pages & Jules</span>
            <span className="md:hidden">GH & Jules</span>
          </button>
        </div>
      </div>
    </header>
  );
};

