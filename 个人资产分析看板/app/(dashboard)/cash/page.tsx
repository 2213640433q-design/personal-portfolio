import { financeData } from "@/lib/data";
import { Card, CardTitle } from "@/components/ui/card";
import Progress from "@/components/ui/progress";
import { formatCurrency, getPercent } from "@/lib/utils";

export default function CashPage() {
  const currentCash = financeData.historical_trend.at(-1)!.cash;
  const cashPercent = getPercent(currentCash, financeData.asset_goals.cash);

  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">现金与月度开销</h2>
      <Card>
        <CardTitle>现金目标进度</CardTitle>
        <p className="mb-2 text-2xl font-semibold">{formatCurrency(currentCash)}</p>
        <Progress value={cashPercent} />
        <p className="mt-2 text-xs text-muted">{cashPercent.toFixed(2)}%</p>
      </Card>

      <Card>
        <CardTitle>月度流水</CardTitle>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-muted">
              <tr>
                <th className="pb-2">账户</th>
                <th className="pb-2">分类</th>
                <th className="pb-2">金额</th>
                <th className="pb-2">占比</th>
              </tr>
            </thead>
            <tbody>
              {financeData.monthly_stats.map((item) => {
                const danger = ["房租", "消费"].includes(item.category);
                return (
                  <tr key={`${item.account}-${item.category}`} className="border-t border-border">
                    <td className="py-2">{item.account}</td>
                    <td className={danger ? "py-2 text-danger" : "py-2"}>{item.category}</td>
                    <td className="py-2">{formatCurrency(item.amount)}</td>
                    <td className="py-2 text-muted">{item.percentage == null ? "-" : `${item.percentage}%`}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </section>
  );
}
