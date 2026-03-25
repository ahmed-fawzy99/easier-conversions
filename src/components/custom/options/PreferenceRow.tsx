import { ReactNode } from "react";

interface PreferenceRowProps {
  label: string;
  description?: string;
  children: ReactNode;
}

export default function PreferenceRow({
  label,
  description,
  children,
}: PreferenceRowProps) {
  return (
    <div className="flex items-center justify-between gap-6 px-5 py-4">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground">{label}</p>
        {description && (
          <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
        )}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}
