export type BeverageType = 'water' | 'sparkling' | 'tea' | 'coffee' | 'juice' | 'other';

export type VolumeUnit = 'ml' | 'oz';

export interface WaterLog {
  id: string;
  uid: string;
  amountMl: number;
  type: BeverageType;
  dateStr: string; // YYYY-MM-DD
  timestamp: string; // ISO string
  note?: string;
}

export interface UserSettings {
  uid: string;
  dailyGoalMl: number;
  unit: VolumeUnit;
  updatedAt?: string;
}

export interface DayStats {
  dateStr: string;
  totalMl: number;
  goalMl: number;
  count: number;
}

export const BEVERAGE_CONFIG: Record<BeverageType, { name: string; color: string; bg: string; iconName: string; hydrationMultiplier: number }> = {
  water: { name: 'Water', color: 'text-cyan-500', bg: 'bg-cyan-50 border-cyan-200', iconName: 'Droplet', hydrationMultiplier: 1.0 },
  sparkling: { name: 'Sparkling Water', color: 'text-blue-500', bg: 'bg-blue-50 border-blue-200', iconName: 'Sparkles', hydrationMultiplier: 1.0 },
  tea: { name: 'Tea', color: 'text-emerald-500', bg: 'bg-emerald-50 border-emerald-200', iconName: 'CupSoda', hydrationMultiplier: 0.9 },
  coffee: { name: 'Coffee', color: 'text-amber-600', bg: 'bg-amber-50 border-amber-200', iconName: 'Coffee', hydrationMultiplier: 0.8 },
  juice: { name: 'Juice', color: 'text-orange-500', bg: 'bg-orange-50 border-orange-200', iconName: 'Citrus', hydrationMultiplier: 0.85 },
  other: { name: 'Other Beverage', color: 'text-indigo-500', bg: 'bg-indigo-50 border-indigo-200', iconName: 'GlassWater', hydrationMultiplier: 0.9 },
};

export const ML_TO_OZ = 0.033814;
export const OZ_TO_ML = 29.5735;

export function formatVolume(amountMl: number, unit: VolumeUnit): string {
  if (unit === 'oz') {
    const oz = Math.round(amountMl * ML_TO_OZ);
    return `${oz} oz`;
  }
  return `${amountMl} ml`;
}
