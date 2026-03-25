import { Button } from '@/components/ui/button';
import { usePrefValue } from '@/hooks/usePrefValue';
import { getPrefs, updateUnits } from '@/lib/preferences';
import { IMPERIAL_UNITS, METRIC_UNITS } from '@/storage/preferences';
import type { UnitPreferences } from '@/types/preferences';

const IMPERIAL_SENTINEL_KEYS: Array<keyof typeof IMPERIAL_UNITS> = [
  'length',
  'mass',
  'temperature',
  'speed',
];

function isImperial(units: UnitPreferences) {
  return IMPERIAL_SENTINEL_KEYS.every(
    (k) => units[k].unit === IMPERIAL_UNITS[k].unit,
  );
}

interface Props {
  onToggle: () => void;
}

export default function UnitSystemToggle({ onToggle }: Props) {
  const [imperial, setImperial] = usePrefValue(
    (p) => isImperial(p.units),
    undefined,
  );

  if (imperial === undefined) return null;

  async function toggle() {
    const next = !imperial;
    const system = next ? IMPERIAL_UNITS : METRIC_UNITS;
    // Preserve per-category enabled state when switching systems
    const current = await getPrefs();
    const merged = Object.fromEntries(
      Object.entries(system).map(([k, v]) => [
        k,
        { unit: v.unit, enabled: current.units[k as keyof UnitPreferences].enabled },
      ]),
    ) as UnitPreferences;
    await updateUnits(merged);
    setImperial(next);
    onToggle();
  }

  return (
    <Button variant="outline" onClick={toggle} className="shrink-0 mt-1">
      {imperial ? 'Use Metric System' : '🦅 Use Freedom Units'}
    </Button>
  );
}
