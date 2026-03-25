import { preferencesItem } from '@/storage/preferences';
import { SITE_PATTERN_ESCAPE_REGEX, SITE_PATTERN_WILDCARD_REGEX } from '@/lib/regex';
import { toast } from 'sonner';
import type {
  CurrencyDisplayPreferences,
  FlagsPreferences,
  Preferences,
  TimePreferences,
  UnitPreferences,
} from '@/types/preferences';

const stamp = () => ({ version: 1, updatedAt: Date.now() });

export const getPrefs = () => preferencesItem.getValue();

async function patchPrefs(
  updater: (current: Preferences) => Omit<Preferences, 'meta'>,
  { silent = false }: { silent?: boolean } = {},
) {
  const current = await getPrefs();
  await preferencesItem.setValue({ ...updater(current), meta: stamp() });
  if (!silent) toast.success('Preference saved');
}

/**
 * Converts a plain-text domain/URL pattern into a stored regex string.
 * Escapes all regex special chars except `*`, which is treated as a wildcard
 * matching any sequence of characters (converted to `.*`).
 * Examples:
 *   "google.com"   → "google\.com"
 *   "*.google.com" → ".*\.google\.com"
 */
export const sanitizeSitePattern = (raw: string) =>
  raw
    .trim()
    .replace(SITE_PATTERN_ESCAPE_REGEX, '\\$&') // escape special chars (not *)
    .replace(SITE_PATTERN_WILDCARD_REGEX, '.*'); // convert wildcard * → .*

export const updateUnits = (patch: Partial<UnitPreferences>) =>
  patchPrefs((c) => ({ ...c, units: { ...c.units, ...patch } }));

export const updateCurrencyBase = (base: string) =>
  patchPrefs((c) => ({ ...c, currency: { ...c.currency, base } }));

export const updateCurrencyDisplay = (
  patch: Partial<CurrencyDisplayPreferences>,
) =>
  patchPrefs((c) => ({
    ...c,
    currency: { ...c.currency, display: { ...c.currency.display, ...patch } },
  }));

export const updateTime = (patch: Partial<TimePreferences>) =>
  patchPrefs((c) => ({ ...c, time: { ...c.time, ...patch } }));

export const updateFlags = (patch: Partial<FlagsPreferences>) =>
  patchPrefs((c) => ({ ...c, flags: { ...c.flags, ...patch } }));

export const updateBlockedSites = (
  blockedSites: string[],
  options?: { silent?: boolean },
) => patchPrefs((c) => ({ ...c, blockedSites }), options);
