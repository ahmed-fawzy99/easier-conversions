import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';

interface SectionHeaderProps {
  title: string;
  badge?: string;
  description?: string;
  toggle?: {
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
  };
}

export default function SectionHeader({ title, badge, description, toggle }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-3">
      <div>
        <div className="flex items-baseline gap-3">
          <h2 className="text-xl font-semibold text-foreground">{title}</h2>
          {badge && <Badge variant="secondary">{badge}</Badge>}
        </div>
        {description && (
          <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
        )}
      </div>
      {toggle && (
        <Switch checked={toggle.checked} onCheckedChange={toggle.onCheckedChange} />
      )}
    </div>
  );
}
