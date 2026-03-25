import { Switch } from '@/components/ui/switch';
import { usePrefValue } from '@/hooks/usePrefValue';
import { updateTime } from '@/lib/preferences';
import PreferenceRow from '../PreferenceRow';

export default function RelativeTimeRow() {
  const [checked, setChecked] = usePrefValue((p) => p.time.relativeTime, true);

  async function handleChange(val: boolean) {
    setChecked(val);
    await updateTime({ relativeTime: val });
  }

  return (
    <PreferenceRow
      label="Relative Time"
      description="Show a hover tooltip on date fields with how long ago or until."
    >
      <Switch checked={checked} onCheckedChange={handleChange} />
    </PreferenceRow>
  );
}
