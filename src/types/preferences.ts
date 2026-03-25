import units from '@/data-access/units';

export type UnitCategory = keyof typeof units;

export type UnitSetting = { enabled: boolean; unit: string };

export type UnitPreferences = {
  [K in UnitCategory]: UnitSetting;
};

export interface CurrencyDisplayPreferences {
  symbolPosition: 'before' | 'after';
  thousandsSep: boolean;
  decimalPlaces: number; // 0–4
}

export interface CurrencyPreferences {
  base: string; // ISO 4217 code
  display: CurrencyDisplayPreferences;
}

export interface TimePreferences {
  timezone: string; // IANA tz string
  format: '12h' | '24h';
  dateFormat: string; // dayjs format string
  relativeTime: boolean;
}

export interface MetaPreferences {
  version: number;
  updatedAt: number;
}

export interface FlagsPreferences {
  units: boolean;
  currency: boolean;
  time: boolean;
}

export interface Preferences {
  units: UnitPreferences;
  currency: CurrencyPreferences;
  time: TimePreferences;
  flags: FlagsPreferences;
  blockedSites: string[];
  meta: MetaPreferences;
}
