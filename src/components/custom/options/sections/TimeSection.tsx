import { usePrefValue } from '@/hooks/usePrefValue';
import { updateFlags } from '@/lib/preferences';
import SectionHeader from '../../common/SectionHeader';
import DateFormatRow from '../rows/DateFormatRow';
import RelativeTimeRow from '../rows/RelativeTimeRow';
import TimeFormatRow from '../rows/TimeFormatRow';
import TimezoneRow from '../rows/TimezoneRow';

export default function TimeSection() {
  const [enabled, setEnabled] = usePrefValue((p) => p.flags?.time ?? false, false);

  async function handleToggle(val: boolean) {
    setEnabled(val);
    await updateFlags({ time: val });
  }

  return (
    <section>
      <SectionHeader
        title="Time & Date"
        description={!enabled ? 'Enable this section to edit settings.' : undefined}
        toggle={{ checked: enabled, onCheckedChange: handleToggle }}
      />
      <div className="relative">
        <div className={!enabled ? 'opacity-50' : undefined}>
          <div className="bg-card rounded-lg border border-border divide-y divide-border shadow-sm">
            <RelativeTimeRow />
            <TimezoneRow />
            <TimeFormatRow />
            <DateFormatRow />
          </div>
        </div>
        {!enabled && <div className="absolute inset-0 cursor-not-allowed" />}
      </div>
    </section>
  );
}
