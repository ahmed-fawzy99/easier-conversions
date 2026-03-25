import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import unitsData from '@/data-access/units';
import { usePrefValue } from '@/hooks/usePrefValue';
import { updateUnits } from '@/lib/preferences';
import type { UnitPreferences, UnitSetting } from '@/types/preferences';
import PreferenceRow from '../PreferenceRow';

const CATEGORY_MAP = {
  length: 'length',
  mass: 'mass',
  temperature: 'temperature',
  volume: 'volume',
  area: 'area',
  speed: 'speed',
  pressure: 'pressure',
  energy: 'energy',
  power: 'power',
} as const satisfies Record<keyof UnitPreferences, keyof typeof unitsData>;

interface UnitRowProps {
  field: keyof UnitPreferences;
  label: string;
  description: string;
}

export default function UnitRow({ field, label, description }: UnitRowProps) {
  const [value, setValue] = usePrefValue<UnitSetting | undefined>(
    (p) => p.units[field],
    undefined,
  );

  if (value === undefined) {
    return (
      <PreferenceRow label={label} description={description}>
        <div className="flex items-center gap-3">
          <div className="w-52 h-9 rounded-md bg-input animate-pulse" />
          <div className="w-9 h-5 rounded-full bg-input animate-pulse" />
        </div>
      </PreferenceRow>
    );
  }
  const setting = value; // narrow out of undefined for closures

  async function handleUnitChange(unit: string) {
    const next = { ...setting, unit };
    setValue(next);
    await updateUnits({ [field]: next });
  }

  async function handleToggle(enabled: boolean) {
    const next = { ...setting, enabled };
    setValue(next);
    await updateUnits({ [field]: next });
  }

  const category = unitsData[CATEGORY_MAP[field]];
  const options = Object.entries(category.units).map(([key, entry]) => ({
    value: key,
    label: entry.label,
  }));

  return (
    <PreferenceRow label={label} description={description}>
      <div className="flex items-center gap-3">
        <Select
          value={value.unit}
          onValueChange={handleUnitChange}
          disabled={!value.enabled}
        >
          <SelectTrigger className="w-52">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {options.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Switch checked={value.enabled} onCheckedChange={handleToggle} />
      </div>
    </PreferenceRow>
  );
}
