import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  unit?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  timestamp?: string;
}

export default function MetricCard({ icon: Icon, label, value, unit, trend, timestamp }: MetricCardProps) {
  return (
    <Card className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-muted-foreground" />
          <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</span>
        </div>
      </div>
      
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-bold font-mono" data-testid={`metric-${label.toLowerCase().replace(/\s+/g, '-')}`}>
          {value}
        </span>
        {unit && <span className="text-sm text-muted-foreground font-mono">{unit}</span>}
      </div>

      {trend && (
        <div className="mt-3 flex items-center gap-1">
          <span className={`text-xs font-medium ${trend.isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
            {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
          </span>
          <span className="text-xs text-muted-foreground">vs last hour</span>
        </div>
      )}

      {timestamp && (
        <div className="mt-2 text-xs text-muted-foreground/70">
          Updated {timestamp}
        </div>
      )}
    </Card>
  );
}
