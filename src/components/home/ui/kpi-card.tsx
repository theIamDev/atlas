// components/dashboard/kpi-card.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/packages/tailwindClassnameMergeLib";
import { LucideIcon } from "lucide-react";

interface KpiCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  description?: string;
  trend?: "up" | "down" | "neutral";
  trendValue?: string;
  progress?: number;
  highlight?: boolean;
  footer?: React.ReactNode;
}

export function KpiCard({
  title,
  value,
  icon: Icon,
  description,
  trend,
  trendValue,
  progress,
  highlight = false,
  footer,
}: KpiCardProps) {
  return (
    <Card
      className={cn(
        "transition-all hover:shadow-md",
        highlight && "border-green-500 bg-green-50/10 dark:bg-green-900/10"
      )}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon
          className={cn(
            "h-4 w-4",
            highlight ? "text-green-600" : "text-muted-foreground"
          )}
        />
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline space-x-2">
          <div
            className={cn(
              "text-2xl font-bold",
              highlight && "text-green-700 dark:text-green-400"
            )}
          >
            {value}
          </div>
          {trend && (
            <span
              className={cn(
                "text-xs font-medium",
                trend === "up"
                  ? "text-green-600"
                  : trend === "down"
                  ? "text-red-600"
                  : "text-muted-foreground"
              )}
            >
              {trend === "up" ? "↑" : "↓"} {trendValue}
            </span>
          )}
        </div>

        {description && (
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        )}

        {/* Optional Progress Bar */}
        {progress !== undefined && (
          <div className="mt-3">
            <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-[10px] text-muted-foreground mt-1 text-right">
              {progress}% of goal
            </p>
          </div>
        )}

        {footer && <div className="mt-3">{footer}</div>}
      </CardContent>
    </Card>
  );
}
