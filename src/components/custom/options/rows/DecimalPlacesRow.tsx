import { Button } from '@/components/ui/button';
import { usePrefValue } from '@/hooks/usePrefValue';
import { updateCurrencyDisplay } from '@/lib/preferences';
import PreferenceRow from '../PreferenceRow';

export default function DecimalPlacesRow() {
  const [value, setValue] = usePrefValue((p) => p.currency.display.decimalPlaces, 2);

  async function handleChange(n: number) {
    setValue(n);
    await updateCurrencyDisplay({ decimalPlaces: n });
  }

  return (
    <PreferenceRow
      label="Decimal Places"
      description="Number of digits shown after the decimal point."
    >
      <div className="inline-flex border border-border rounded-md overflow-hidden">
        {[0, 1, 2, 3, 4].map((n) => (
          <Button
            key={n}
            variant={value === n ? 'default' : 'ghost'}
            size="sm"
            className="w-8"
            onClick={() => handleChange(n)}
          >
            {n}
          </Button>
        ))}
      </div>
    </PreferenceRow>
  );
}
