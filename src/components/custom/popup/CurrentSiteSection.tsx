import { Switch } from '@/components/ui/switch';
import { sanitizeSitePattern, updateBlockedSites } from '@/lib/preferences';
import { RefreshCw } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function CurrentSiteSection() {
  const [hostname, setHostname] = useState<string | null | undefined>(
    undefined,
  );
  const [blockedSites, setBlockedSites] = usePrefValue(
    (p) => p.blockedSites,
    [],
  );
  const [needsRefresh, setNeedsRefresh] = useState(false);

  useEffect(() => {
    browser.tabs
      .query({ active: true, currentWindow: true })
      .then((tabs) => {
        const url = tabs[0]?.url;
        if (!url) return setHostname(null);
        try {
          const { hostname: h } = new URL(url);
          setHostname(h || null);
        } catch {
          setHostname(null);
        }
      })
      .catch(() => setHostname(null));
  }, []);

  const escapedHostname = hostname ? sanitizeSitePattern(hostname) : null;
  const isBlocked = escapedHostname
    ? blockedSites.includes(escapedHostname)
    : false;
  const isSpecialPage = hostname === null;

  async function toggleSite() {
    if (!escapedHostname) return;
    const next = isBlocked
      ? blockedSites.filter((p) => p !== escapedHostname)
      : [...blockedSites, escapedHostname];
    await updateBlockedSites(next, { silent: true });
    setBlockedSites(next);
    setNeedsRefresh(true);
  }

  return (
    <div className="px-4 py-4 space-y-1">
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
        Current site 
      </p>
      <div className="flex items-center justify-between gap-3 py-2">
        <div className="min-w-0">
          {hostname === undefined ? (
            <span className="text-sm text-muted-foreground">Loading...</span>
          ) : isSpecialPage ? (
            <span className="text-sm text-muted-foreground">
              Not a web page
            </span>
          ) : (
            <>
              <p className="text-sm font-medium truncate">{hostname}</p>
              <p className="text-xs text-muted-foreground">
                {isBlocked ? 'Extension disabled' : 'Extension active'}
              </p>
            </>
          )}
        </div>
        <Switch
          checked={!isBlocked}
          onCheckedChange={toggleSite}
          disabled={hostname === undefined || isSpecialPage}
          aria-label="Enable extension on this site"
        />
      </div>

      {needsRefresh && (
        <button
          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors pt-1 cursor-pointer"
          onClick={() =>
            browser.tabs
              .query({ active: true, currentWindow: true })
              .then(([tab]) => {
                if (tab?.id) browser.tabs.reload(tab.id);
              })
          }
        >
          <RefreshCw className="h-3 w-3 shrink-0" />
          <span>Refresh the page to apply changes</span>
        </button>
      )}
    </div>
  );
}
