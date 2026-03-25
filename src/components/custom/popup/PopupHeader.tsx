import { Button } from '@/components/ui/button';
import { Settings } from 'lucide-react';

export default function PopupHeader() {
  return (
    <div className="flex items-center justify-between px-4 py-2 border-b">
      <div className="flex items-center gap-2">
        <img src="/icon/32.png" alt="Easier Conversions" className="h-5 w-5" />
        <span className="font-semibold text-sm">Easier Conversions</span>
      </div>
      <Button
        variant="ghost"
        size="icon"
        className="h-7 w-7 text-muted-foreground"
        onClick={() => browser.runtime.openOptionsPage()}
        aria-label="Open preferences"
      >
        <Settings className="h-4 w-4" />
      </Button>
    </div>
  );
}
