import React, { useState } from 'react';
import { Plus, Coffee, CupSoda, Droplet, Sparkles, Citrus, GlassWater, Send } from 'lucide-react';
import { BeverageType, VolumeUnit, BEVERAGE_CONFIG, ML_TO_OZ, OZ_TO_ML } from '../types';

interface QuickAddProps {
  onAddLog: (amountMl: number, type: BeverageType, note?: string) => void;
  unit: VolumeUnit;
}

const PRESETS = [
  { label: 'Small Glass', amountMl: 250, icon: '🥛' },
  { label: 'Bottle', amountMl: 500, icon: '🍾' },
  { label: 'Large Flask', amountMl: 750, icon: '🥤' },
  { label: 'Hydration Pack', amountMl: 1000, icon: '🪣' },
];

const BEVERAGE_TYPES: BeverageType[] = ['water', 'sparkling', 'tea', 'coffee', 'juice', 'other'];

export const QuickAdd: React.FC<QuickAddProps> = ({ onAddLog, unit }) => {
  const [selectedType, setSelectedType] = useState<BeverageType>('water');
  const [customAmount, setCustomAmount] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handlePresetClick = (amountMl: number) => {
    onAddLog(amountMl, selectedType, note.trim() || undefined);
    setNote('');
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(customAmount);
    if (!parsed || parsed <= 0) return;

    const amountInMl = unit === 'oz' ? Math.round(parsed * OZ_TO_ML) : Math.round(parsed);

    setIsSubmitting(true);
    onAddLog(amountInMl, selectedType, note.trim() || undefined);
    setCustomAmount('');
    setNote('');
    setIsSubmitting(false);
  };

  const formatPresetAmount = (ml: number) => {
    if (unit === 'oz') {
      return `${Math.round(ml * ML_TO_OZ)} oz`;
    }
    return `${ml} ml`;
  };

  return (
    <div className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-100 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
          <Plus className="w-4 h-4 text-blue-600" />
          <span>Quick Intake Logging</span>
        </h3>
        <span className="text-xs text-slate-400 font-medium">Select beverage & volume</span>
      </div>

      {/* Beverage Category Selector */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
          Beverage Type
        </label>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {BEVERAGE_TYPES.map((type) => {
            const config = BEVERAGE_CONFIG[type];
            const isSelected = selectedType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={`flex flex-col items-center justify-center p-2.5 rounded-2xl border text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-blue-50 border-blue-200 text-blue-700 shadow-2xs'
                    : 'bg-slate-50 border-slate-100 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {type === 'water' && <Droplet className="w-4 h-4 text-blue-600 mb-1" />}
                {type === 'sparkling' && <Sparkles className="w-4 h-4 text-blue-500 mb-1" />}
                {type === 'tea' && <CupSoda className="w-4 h-4 text-emerald-600 mb-1" />}
                {type === 'coffee' && <Coffee className="w-4 h-4 text-amber-600 mb-1" />}
                {type === 'juice' && <Citrus className="w-4 h-4 text-orange-500 mb-1" />}
                {type === 'other' && <GlassWater className="w-4 h-4 text-indigo-500 mb-1" />}
                <span className="truncate w-full text-center">{config.name.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Preset Volume Quick Buttons */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
          One-Tap Presets
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {PRESETS.map((preset) => (
            <button
              key={preset.amountMl}
              type="button"
              onClick={() => handlePresetClick(preset.amountMl)}
              className="flex flex-col items-center justify-center p-4 bg-blue-50/60 border border-blue-100/80 rounded-2xl hover:bg-blue-100 transition-all text-center group"
            >
              <span className="text-lg font-bold text-blue-700">
                +{formatPresetAmount(preset.amountMl)}
              </span>
              <span className="text-xs text-blue-500 font-medium">{preset.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Custom Amount Form */}
      <form onSubmit={handleCustomSubmit} className="pt-2 border-t border-slate-100 space-y-3">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
          Custom Intake
        </label>
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <input
              type="number"
              min="1"
              max="5000"
              placeholder={`Amount (${unit})`}
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 font-medium transition-colors"
            />
            <span className="absolute right-3.5 top-2.5 text-xs text-slate-400 uppercase font-bold">
              {unit}
            </span>
          </div>

          <input
            type="text"
            placeholder="Optional note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-500 font-medium transition-colors"
          />

          <button
            type="submit"
            disabled={!customAmount || isSubmitting}
            className="px-5 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-xs transition-all shrink-0"
          >
            <Send className="w-4 h-4" />
            <span>Log Drink</span>
          </button>
        </div>
      </form>
    </div>
  );
};

