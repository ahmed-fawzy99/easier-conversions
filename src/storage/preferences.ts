import { storage } from '#imports';
import type { Preferences } from '@/types/preferences';

export const METRIC_UNITS: Preferences['units'] = {
  length: { enabled: true, unit: 'm' },
  mass: { enabled: true, unit: 'kg' },
  temperature: { enabled: true, unit: 'c' },
  volume: { enabled: true, unit: 'l' },
  area: { enabled: true, unit: 'm2' },
  speed: { enabled: true, unit: 'kmh' },
  pressure: { enabled: true, unit: 'bar' },
  energy: { enabled: true, unit: 'j' },
  power: { enabled: true, unit: 'w' },
};

export const IMPERIAL_UNITS: Preferences['units'] = {
  length: { enabled: true, unit: 'mi' },
  mass: { enabled: true, unit: 'lb' },
  temperature: { enabled: true, unit: 'f' },
  volume: { enabled: true, unit: 'gal' },
  area: { enabled: true, unit: 'ft2' },
  speed: { enabled: true, unit: 'mph' },
  pressure: { enabled: true, unit: 'psi' },
  energy: { enabled: true, unit: 'btu' },
  power: { enabled: true, unit: 'hp' },
};

export const DEFAULT_PREFERENCES: Preferences = {
  units: METRIC_UNITS,
  currency: {
    base: 'USD',
    display: {
      symbolPosition: 'before',
      thousandsSep: true,
      decimalPlaces: 2,
    },
  },
  time: {
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    format: '24h',
    dateFormat: 'DD/MM/YYYY',
    relativeTime: true,
  },
  flags: { units: true, currency: false, time: false },
  blockedSites: [],
  meta: { version: 1, updatedAt: Date.now() },
};

export const preferencesItem = storage.defineItem<Preferences>(
  'sync:easier_conversions_preferences',
  { defaultValue: DEFAULT_PREFERENCES },
);
