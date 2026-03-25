import { Button } from '@/components/ui/button';
import { usePrefValue } from '@/hooks/usePrefValue';
import { updateTime } from '@/lib/preferences';
import PreferenceRow from '../PreferenceRow';

export default function TimeFormatRow() {
  const [value, setValue] = usePrefValue<'12h' | '24h'>((p) => p.time.format, '24h');

  async function handleChange(fmt: '12h' | '24h') {
    setValue(fmt);
    await updateTime({ format: fmt });
  }

  return (
    <PreferenceRow
      label="Time Format"
      description="Choose between 12-hour and 24-hour clock."
    >
      <div className="inline-flex border border-border rounded-md overflow-hidden">
        {(['12h', '24h'] as const).map((fmt) => (
          <Button
            key={fmt}
            variant={value === fmt ? 'default' : 'ghost'}
            size="sm"
            onClick={() => handleChange(fmt)}
          >
            {fmt}
          </Button>
        ))}
      </div>
    </PreferenceRow>
  );
}
