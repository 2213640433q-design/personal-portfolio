import KpiCard from "@/components/kpi-card";
import OverviewCharts from "@/components/overview-charts";
import { financeData } from "@/lib/data";
import { Card } from "@/components/ui/card";

export default function OverviewPage() {
  const current = financeData.historical_trend.at(-1)!;
  const previous = financeData.historical_trend.at(-2)!;
  const trend = ((current.total - previous.total) / previous.total) * 100;

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">整体看板</h2>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <KpiCard title="当前总资产" value={financeData.total_asset} trend={trend} />
        <KpiCard title="总目标达成率" value={financeData.total_asset} target={financeData.asset_goals.total} />
        <KpiCard title="当月现金" value={current.cash} target={financeData.asset_goals.cash} />
      </div>
      <OverviewCharts />
      <Card className="text-sm text-muted">数据日期：{financeData.current_date}</Card>
    </section>
  );
}
