import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { usePrefValue } from '@/hooks/usePrefValue';
import { updateTime } from '@/lib/preferences';
import { useVirtualizer } from '@tanstack/react-virtual';
import { Check, ChevronsUpDown, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import PreferenceRow from '../PreferenceRow';

const BROWSER_TZ = Intl.DateTimeFormat().resolvedOptions().timeZone;

const TIMEZONES: string[] = (() => {
  try {
    return Intl.supportedValuesOf('timeZone');
  } catch {
    return [
      'Africa/Abidjan',
      'Africa/Cairo',
      'Africa/Johannesburg',
      'Africa/Lagos',
      'Africa/Nairobi',
      'America/Anchorage',
      'America/Argentina/Buenos_Aires',
      'America/Bogota',
      'America/Chicago',
      'America/Denver',
      'America/Detroit',
      'America/Halifax',
      'America/Los_Angeles',
      'America/Mexico_City',
      'America/New_York',
      'America/Phoenix',
      'America/Santiago',
      'America/Sao_Paulo',
      'America/Toronto',
      'America/Vancouver',
      'Asia/Bangkok',
      'Asia/Colombo',
      'Asia/Dubai',
      'Asia/Hong_Kong',
      'Asia/Jakarta',
      'Asia/Karachi',
      'Asia/Kolkata',
      'Asia/Kuala_Lumpur',
      'Asia/Manila',
      'Asia/Seoul',
      'Asia/Shanghai',
      'Asia/Singapore',
      'Asia/Taipei',
      'Asia/Tehran',
      'Asia/Tokyo',
      'Atlantic/Reykjavik',
      'Australia/Melbourne',
      'Australia/Perth',
      'Australia/Sydney',
      'Europe/Amsterdam',
      'Europe/Athens',
      'Europe/Berlin',
      'Europe/Brussels',
      'Europe/Dublin',
      'Europe/Helsinki',
      'Europe/Istanbul',
      'Europe/Lisbon',
      'Europe/London',
      'Europe/Madrid',
      'Europe/Moscow',
      'Europe/Oslo',
      'Europe/Paris',
      'Europe/Prague',
      'Europe/Rome',
      'Europe/Stockholm',
      'Europe/Vienna',
      'Europe/Warsaw',
      'Europe/Zurich',
      'Pacific/Auckland',
      'Pacific/Honolulu',
      'Pacific/Midway',
      'UTC',
    ];
  }
})();

export default function TimezoneRow() {
  const [value, setValue] = usePrefValue((p) => p.time.timezone, BROWSER_TZ);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [listEl, setListEl] = useState<HTMLDivElement | null>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return q
      ? TIMEZONES.filter((tz) => tz.toLowerCase().includes(q))
      : TIMEZONES;
  }, [search]);

  const virtualizer = useVirtualizer({
    count: filtered.length,
    getScrollElement: () => listEl,
    estimateSize: () => 32,
    overscan: 8,
  });

  async function handleSelect(tz: string) {
    setValue(tz);
    setOpen(false);
    setSearch('');
    await updateTime({ timezone: tz });
  }

  return (
    <PreferenceRow
      label="Timezone"
      description={`Browser default: ${BROWSER_TZ}`}
    >
      <div className="flex flex-col items-end gap-1.5">
        <Popover
          open={open}
          onOpenChange={(o) => {
            setOpen(o);
            if (!o) setSearch('');
          }}
        >
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className="w-56 justify-between font-normal bg-transparent border-input"
            >
              <span className="truncate">{value}</span>
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-64 p-0" align="end">
            <div className="p-2 border-b border-input">
              <Input
                placeholder="Search timezone…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-8 text-sm"
                autoFocus
              />
            </div>
            {filtered.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                No timezone found.
              </p>
            ) : (
              <div
                ref={setListEl}
                className="overflow-y-auto"
                style={{ height: 240 }}
              >
                <div
                  style={{
                    height: virtualizer.getTotalSize(),
                    position: 'relative',
                  }}
                >
                  {virtualizer.getVirtualItems().map((item) => {
                    const tz = filtered[item.index];
                    return (
                      <div
                        key={tz}
                        style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          height: item.size,
                          transform: `translateY(${item.start}px)`,
                        }}
                      >
                        <button
                          onClick={() => handleSelect(tz)}
                          className="flex items-center gap-2 w-full px-3 h-full text-left hover:bg-input transition-colors"
                        >
                          <Check
                            className={`h-3.5 w-3.5 shrink-0 ${value === tz ? 'opacity-100' : 'opacity-0'}`}
                          />
                          <span className="text-xs truncate">{tz}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </PopoverContent>
        </Popover>
        {value !== BROWSER_TZ && (
          <button
            onClick={() => handleSelect(BROWSER_TZ)}
            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <RotateCcw className="h-3 w-3" />
            Reset to browser default
          </button>
        )}
      </div>
    </PreferenceRow>
  );
}
