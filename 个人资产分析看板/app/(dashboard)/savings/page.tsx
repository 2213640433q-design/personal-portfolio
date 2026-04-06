import { financeData } from "@/lib/data";
import { Card, CardTitle } from "@/components/ui/card";
import Progress from "@/components/ui/progress";
import { cn, formatCurrency, getPercent } from "@/lib/utils";

export default function SavingsPage() {
  const currentSavings = financeData.historical_trend.at(-1)!.savings;
  const target = financeData.asset_goals.savings;
  const progress = getPercent(currentSavings, target);

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">储蓄专题</h2>
      <Card>
        <CardTitle>储蓄明细</CardTitle>
        <div className="space-y-2 text-sm">
          {financeData.monthly_stats
            .filter((item) => item.category === "储蓄")
            .map((item) => (
              <div key={item.account} className="flex justify-between">
                <span>{item.account}</span>
                <span>{formatCurrency(item.amount)}</span>
              </div>
            ))}
        </div>
      </Card>
      <Card>
        <CardTitle>储蓄目标达成</CardTitle>
        <p className="mb-2 text-2xl font-semibold">{formatCurrency(currentSavings)}</p>
        <Progress value={progress} indicatorClassName={cn(progress > 100 ? "bg-success" : "bg-primary")} />
        <p className={cn("mt-2 text-xs", progress > 100 ? "text-success" : "text-muted")}>{progress.toFixed(2)}%</p>
      </Card>
    </section>
  );
}
