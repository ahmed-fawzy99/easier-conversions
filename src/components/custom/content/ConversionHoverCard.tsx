import { cn } from '@/lib/utils';
import { HoverCard } from 'radix-ui';
import { useEffect, useRef, useState } from 'react';

interface HoverState {
  open: boolean;
  original: string;
}

const CLOSE_DELAY = 50;

export function ConversionHoverCard({
  shadowContainer,
}: {
  shadowContainer: HTMLElement;
}) {
  const [state, setState] = useState<HoverState>({ open: false, original: '' });
  const triggerRef = useRef<HTMLSpanElement>(null);
  const overSpan = useRef(false);
  const overCard = useRef(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  const scheduleClose = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => {
      if (!overSpan.current && !overCard.current)
        setState((s) => ({ ...s, open: false }));
    }, CLOSE_DELAY);
  };

  useEffect(() => {
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const original = t.dataset?.ecOriginal;
      if (!original) return;
      clearTimeout(closeTimer.current);
      const rect = t.getBoundingClientRect();
      if (triggerRef.current) {
        Object.assign(triggerRef.current.style, {
          top: `${rect.top}px`,
          left: `${rect.left}px`,
          width: `${rect.width}px`,
          height: `${rect.height}px`,
        });
      }
      overSpan.current = true;
      setState({ open: true, original });
    };

    const onOut = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.dataset?.ecOriginal) {
        overSpan.current = false;
        scheduleClose();
      }
    };

    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    return () => {
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      clearTimeout(closeTimer.current);
    };
  }, []);

  return (
    <HoverCard.Root
      open={state.open}
      onOpenChange={(open) => setState((s) => ({ ...s, open }))}
    >
      <HoverCard.Trigger asChild>
        <span
          ref={triggerRef}
          style={{ position: 'fixed', pointerEvents: 'none', opacity: 0 }}
        />
      </HoverCard.Trigger>
      <HoverCard.Portal container={shadowContainer}>
        <HoverCard.Content
          side="bottom"
          align="start"
          sideOffset={4}
          onMouseEnter={() => {
            overCard.current = true;
            clearTimeout(closeTimer.current);
          }}
          onMouseLeave={() => {
            overCard.current = false;
            scheduleClose();
          }}
          className={cn(
            'z-50 w-auto origin-(--radix-hover-card-content-transform-origin) rounded-lg bg-popover p-3 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-hidden',
            'duration-100 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95',
            'data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95',
          )}
        >
          <div className="text-sm">
            <p className="text-muted-foreground text-xs font-medium uppercase tracking-wide mb-1">
              Original
            </p>
            <p className="font-medium">{state.original}</p>
          </div>
        </HoverCard.Content>
      </HoverCard.Portal>
    </HoverCard.Root>
  );
}
