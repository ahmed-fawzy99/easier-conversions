import { Button } from '@/components/ui/button';

export default function PopupFooter() {
  return (
    <div className="px-4 pb-4">
      <Button
        variant="default"
        size="sm"
        className="w-full text-xs"
        onClick={() => browser.runtime.openOptionsPage()}
      >
        Open Preferences
      </Button>
    </div>
  );
}
