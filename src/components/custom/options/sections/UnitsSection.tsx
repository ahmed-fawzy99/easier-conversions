import { usePrefValue } from '@/hooks/usePrefValue';
import { updateFlags } from '@/lib/preferences';
import SectionHeader from '../../common/SectionHeader';
import UnitRow from '../rows/UnitRow';

const ROWS = [
  {
    field: 'length',
    label: 'Length',
    description: 'Default unit for distance and dimensions.',
  },
  {
    field: 'mass',
    label: 'Mass',
    description: 'Default unit for mass.',
  },
  {
    field: 'temperature',
    label: 'Temperature',
    description: 'Default temperature scale.',
  },
  {
    field: 'volume',
    label: 'Volume',
    description: 'Default unit for liquid measurement.',
  },
  {
    field: 'area',
    label: 'Area',
    description: 'Default unit for surface area.',
  },
  { field: 'speed', label: 'Speed', description: 'Default unit for velocity.' },
  {
    field: 'pressure',
    label: 'Pressure',
    description: 'Default unit for pressure measurement.',
  },
  {
    field: 'energy',
    label: 'Energy',
    description: 'Default unit for energy and heat.',
  },
  {
    field: 'power',
    label: 'Power',
    description: 'Default unit for power output.',
  },
] as const;

export default function UnitsSection() {
  const [enabled, setEnabled] = usePrefValue(
    (p) => p.flags?.units ?? true,
    true,
  );

  async function handleToggle(val: boolean) {
    setEnabled(val);
    await updateFlags({ units: val });
  }

  return (
    <section>
      <SectionHeader
        title="Units"
        description={
          !enabled ? 'Enable this section to edit settings.' : undefined
        }
        toggle={{ checked: enabled, onCheckedChange: handleToggle }}
      />
      <div className="relative">
        <div className={!enabled ? 'opacity-50' : undefined}>
          <div className="bg-card rounded-lg border border-border divide-y divide-border shadow-sm">
            {ROWS.map((row) => (
              <UnitRow key={row.field} {...row} />
            ))}
          </div>
        </div>
        {!enabled && <div className="absolute inset-0 cursor-not-allowed" />}
      </div>
      <p className="text-muted-foreground mt-2">
        Toggle individual unit types to control exactly what gets converted on
        the page.
      </p>
    </section>
  );
}
