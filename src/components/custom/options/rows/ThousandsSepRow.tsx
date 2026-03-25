import { Switch } from '@/components/ui/switch';
import { usePrefValue } from '@/hooks/usePrefValue';
import { updateCurrencyDisplay } from '@/lib/preferences';
import PreferenceRow from '../PreferenceRow';

export default function ThousandsSepRow() {
  const [checked, setChecked] = usePrefValue((p) => p.currency.display.thousandsSep, true);

  async function handleChange(val: boolean) {
    setChecked(val);
    await updateCurrencyDisplay({ thousandsSep: val });
  }

  return (
    <PreferenceRow
      label="Thousands Separator"
      description="Format numbers as 1,000 instead of 1000."
    >
      <Switch checked={checked} onCheckedChange={handleChange} />
    </PreferenceRow>
  );
}
