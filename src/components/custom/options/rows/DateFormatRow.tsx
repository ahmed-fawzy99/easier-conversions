import { Input } from '@/components/ui/input';
import { getPrefs, updateTime } from '@/lib/preferences';
import { useEffect, useState } from 'react';
import { z } from 'zod';

const PRESETS = [
  { format: 'DD/MM/YYYY', example: '31/12/2024' },
  { format: 'MM/DD/YYYY', example: '12/31/2024' },
  { format: 'YYYY-MM-DD', example: '2024-12-31' },
  { format: 'D MMM YYYY', example: '31 Dec 2024' },
  { format: 'MMM D, YYYY', example: 'Dec 31, 2024' },
  { format: 'YYYY/MM/DD', example: '2024/12/31' },
];

// Valid dayjs format tokens
const DAYJS_TOKEN_RE =
  /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|m{1,2}|s{1,2}|S{1,3}|A|a|Z{1,2}|X|x|Q|w{1,2}|W{1,2}|k{1,2}/g;

const dayjsFormatSchema = z
  .string()
  .min(1, 'Format cannot be empty')
  .max(50, 'Format is too long')
  .refine(
    (val) => DAYJS_TOKEN_RE.test(val),
    'Must contain at least one valid dayjs token (e.g. DD, MM, YYYY)',
  );

export default function DateFormatRow() {
  const [dateFormat, setDateFormat] = useState('DD/MM/YYYY');
  const [customInput, setCustomInput] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getPrefs().then((p) => {
      const fmt = p.time.dateFormat;
      setDateFormat(fmt);
      if (!PRESETS.some((pr) => pr.format === fmt)) setCustomInput(fmt);
    });
  }, []);

  async function save(fmt: string) {
    await updateTime({ dateFormat: fmt });
  }

  function handlePreset(fmt: string) {
    setDateFormat(fmt);
    setCustomInput('');
    setError(null);
    save(fmt);
  }

  function handleCustomChange(val: string) {
    setCustomInput(val);
    if (!val.trim()) {
      setError(null);
      return;
    }
    const result = dayjsFormatSchema.safeParse(val.trim());
    if (result.success) {
      setError(null);
      setDateFormat(val.trim());
      save(val.trim());
    } else {
      setError(result.error.issues[0].message);
    }
  }

  const activeIsPreset = PRESETS.some((p) => p.format === dateFormat);

  return (
    <div className="px-5 py-4">
      <p className="text-sm font-medium text-foreground">Date Format</p>
      <p className="text-xs text-muted-foreground mt-0.5">
        Choose your preferred chronological display.
      </p>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {PRESETS.map(({ format, example }) => (
          <button
            key={format}
            onClick={() => handlePreset(format)}
            className={`flex flex-col items-center px-3 py-2.5 rounded-md border text-center transition-colors ${
              dateFormat === format && activeIsPreset
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-border bg-background hover:bg-accent text-foreground'
            }`}
          >
            <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wide mb-0.5">
              {format}
            </span>
            <span className="text-sm font-medium">{example}</span>
          </button>
        ))}
      </div>
      <div className="mt-3">
        <label className="text-xs text-muted-foreground mb-1.5 block">
          Custom format (dayjs tokens)
        </label>
        <Input
          placeholder="e.g. ddd, MMM D YYYY"
          value={customInput}
          onChange={(e) => handleCustomChange(e.target.value)}
          className={`font-mono text-sm ${error ? 'border-destructive focus-visible:ring-destructive/20' : ''}`}
        />
        {error && <p className="text-xs text-destructive mt-1">{error}</p>}
      </div>
    </div>
  );
}
