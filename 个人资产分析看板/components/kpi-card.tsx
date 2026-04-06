import Progress from "@/components/ui/progress";
import { Card, CardTitle } from "@/components/ui/card";
import { cn, formatCurrency, getPercent } from "@/lib/utils";

interface KPIProps {
  title: string;
  value: number;
  target?: number;
  trend?: number;
}

export default function KpiCard({ title, value, target, trend }: KPIProps) {
  const progress = target ? getPercent(value, target) : 0;
  const overTarget = target ? progress > 100 : false;

  return (
    <Card>
      <CardTitle>{title}</CardTitle>
      <div className="text-2xl font-semibold">{formatCurrency(value)}</div>
      {trend !== undefined && (
        <p className={cn("mt-2 text-xs", trend >= 0 ? "text-success" : "text-danger")}>
          {trend >= 0 ? "+" : ""}
          {trend.toFixed(2)}%
        </p>
      )}
      {target && (
        <div className="mt-3 space-y-1">
          <div className="flex justify-between text-xs text-muted">
            <span>{progress.toFixed(2)}%</span>
            <span>目标 {formatCurrency(target)}</span>
          </div>
          <Progress value={progress} indicatorClassName={overTarget ? "bg-success" : "bg-primary"} />
        </div>
      )}
    </Card>
  );
}
