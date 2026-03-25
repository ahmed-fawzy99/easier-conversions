import { Button } from '@/components/ui/button';
import { usePrefValue } from '@/hooks/usePrefValue';
import { updateCurrencyDisplay } from '@/lib/preferences';
import PreferenceRow from '../PreferenceRow';

export default function SymbolPositionRow() {
  const [value, setValue] = usePrefValue<'before' | 'after'>((p) => p.currency.display.symbolPosition, 'before');

  async function handleChange(pos: 'before' | 'after') {
    setValue(pos);
    await updateCurrencyDisplay({ symbolPosition: pos });
  }

  return (
    <PreferenceRow
      label="Symbol Position"
      description="Where to place the currency symbol."
    >
      <div className="inline-flex border border-border rounded-md overflow-hidden">
        {(['before', 'after'] as const).map((pos) => (
          <Button
            key={pos}
            variant={value === pos ? 'default' : 'ghost'}
            size="sm"
            className="capitalize"
            onClick={() => handleChange(pos)}
          >
            {pos}
          </Button>
        ))}
      </div>
    </PreferenceRow>
  );
}
