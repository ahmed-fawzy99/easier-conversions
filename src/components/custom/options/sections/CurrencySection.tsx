import { usePrefValue } from '@/hooks/usePrefValue';
import { updateFlags } from '@/lib/preferences';
import SectionHeader from '../../common/SectionHeader';
import BaseCurrencyRow from '../rows/BaseCurrencyRow';
import DecimalPlacesRow from '../rows/DecimalPlacesRow';
import SymbolPositionRow from '../rows/SymbolPositionRow';
import ThousandsSepRow from '../rows/ThousandsSepRow';

export default function CurrencySection() {
  const [enabled, setEnabled] = usePrefValue((p) => p.flags?.currency ?? false, false);

  async function handleToggle(val: boolean) {
    setEnabled(val);
    await updateFlags({ currency: val });
  }

  return (
    <section>
      <SectionHeader
        title="Currencies"
        description={!enabled ? 'Enable this section to edit settings.' : undefined}
        toggle={{ checked: enabled, onCheckedChange: handleToggle }}
      />
      <div className="relative">
        <div className={!enabled ? 'opacity-50' : undefined}>
          <div className="bg-card rounded-lg border border-border divide-y divide-border shadow-sm">
            <BaseCurrencyRow />
            <SymbolPositionRow />
            <ThousandsSepRow />
            <DecimalPlacesRow />
          </div>
        </div>
        {!enabled && <div className="absolute inset-0 cursor-not-allowed" />}
      </div>
    </section>
  );
}
