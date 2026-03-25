import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { sanitizeSitePattern, updateBlockedSites } from '@/lib/preferences';
import { Trash2 } from 'lucide-react';
import { useState } from 'react';

const EXAMPLES = [
  { input: 'google.com', description: 'Blocks all Google pages' },
  { input: 'mail.google.com', description: 'Blocks Gmail only' },
  { input: '*.google.com', description: 'Blocks all Google subdomains' },
];

export default function SiteBlocklistPage() {
  const [blockedSites, setBlockedSites] = usePrefValue(
    (p) => p.blockedSites,
    [],
  );
  const [input, setInput] = useState('');

  async function addPattern() {
    const pattern = sanitizeSitePattern(input);
    if (!pattern || blockedSites.includes(pattern)) return;
    const next = [...blockedSites, pattern];
    await updateBlockedSites(next);
    setBlockedSites(next);
    setInput('');
  }

  async function removePattern(pattern: string) {
    const next = blockedSites.filter((p) => p !== pattern);
    await updateBlockedSites(next);
    setBlockedSites(next);
  }

  return (
    <div className="max-w-2xl mx-auto py-10 px-6 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Site Blocklist</h1>
        <p className="text-muted-foreground text-sm mt-1">
          The extension runs on all websites by default. Add a domain below to
          disable it on specific sites. Just type the domain — no escaping
          needed.
        </p>
      </div>

      {/* Examples */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
          Examples
        </p>
        <div className="rounded-md border divide-y bg-card">
          {EXAMPLES.map(({ input: ex, description }) => (
            <div
              key={ex}
              className="flex items-center justify-between px-3 py-2 gap-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                <code className="text-sm font-mono text-foreground shrink-0">
                  {ex}
                </code>
                <span className="text-xs text-muted-foreground truncate">
                  {description}
                </span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="text-xs h-6 shrink-0"
                onClick={() => setInput(ex)}
              >
                Use
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Add form */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
          Add site
        </p>
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addPattern()}
            placeholder="e.g. example.com"
          />
          <Button onClick={addPattern} disabled={!input.trim()}>
            Add
          </Button>
        </div>
      </div>

      {/* Blocked list */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
          Blocked sites
        </p>
        {blockedSites.length === 0 ? (
          <p className="text-sm text-muted-foreground py-4 text-center border border-dashed rounded-md">
            No sites blocked — the extension runs everywhere.
          </p>
        ) : (
          <div className="rounded-md border divide-y">
            {blockedSites.map((pattern) => (
              <div
                key={pattern}
                className="flex items-center justify-between gap-3 px-3 py-2 bg-card"
              >
                <code className="text-sm font-mono text-foreground flex-1 truncate">
                  {pattern}
                </code>
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0 h-7 w-7 text-muted-foreground hover:text-destructive"
                  onClick={() => removePattern(pattern)}
                  aria-label={`Remove ${pattern}`}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
