import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import currenciesData from '@/data-access/currencies.json';
import { usePrefValue } from '@/hooks/usePrefValue';
import { updateCurrencyBase } from '@/lib/preferences';
import { useVirtualizer } from '@tanstack/react-virtual';
import { Check, ChevronsUpDown } from 'lucide-react';
import { useMemo, useState } from 'react';
import PreferenceRow from '../PreferenceRow';

type CurrencyEntry = { symbol: string; name: string; code: string };

const currencyList = (Object.values(currenciesData) as CurrencyEntry[]).sort(
  (a, b) => a.code.localeCompare(b.code),
);

export default function BaseCurrencyRow() {
  const [value, setValue] = usePrefValue((p) => p.currency.base, 'USD');
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [listEl, setListEl] = useState<HTMLDivElement | null>(null);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return q
      ? currencyList.filter(
          (c) =>
            c.code.toLowerCase().includes(q) ||
            c.name.toLowerCase().includes(q),
        )
      : currencyList;
  }, [search]);

  const virtualizer = useVirtualizer({
    count: filtered.length,
    getScrollElement: () => listEl,
    estimateSize: () => 32,
    overscan: 8,
  });

  async function handleSelect(code: string) {
    setValue(code);
    setOpen(false);
    setSearch('');
    await updateCurrencyBase(code);
  }

  const selected = currencyList.find((c) => c.code === value);

  return (
    <PreferenceRow
      label="Base Currency"
      description="Your primary currency for all conversions."
    >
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
            className="w-52 justify-between font-normal bg-transparent border-input"
          >
            <span className="truncate">
              {selected ? `${selected.code} — ${selected.name}` : value}
            </span>
            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-64 p-0" align="end">
          <div className="p-2 border-b border-border">
            <Input
              placeholder="Search currency…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-8 text-sm"
              autoFocus
            />
          </div>
          {filtered.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">
              No currency found.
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
                  const c = filtered[item.index];
                  return (
                    <div
                      key={c.code}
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
                        onClick={() => handleSelect(c.code)}
                        className="flex items-center gap-2 w-full px-3 h-full text-left hover:bg-input transition-colors"
                      >
                        <Check
                          className={`h-3.5 w-3.5 shrink-0 ${value === c.code ? 'opacity-100' : 'opacity-0'}`}
                        />
                        <span className="font-mono text-xs text-muted-foreground w-10 shrink-0">
                          {c.code}
                        </span>
                        <span className="text-xs truncate">{c.name}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </PopoverContent>
      </Popover>
    </PreferenceRow>
  );
}
