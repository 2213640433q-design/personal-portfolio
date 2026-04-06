import { Card, CardTitle } from "@/components/ui/card";
import KpiCard from "@/components/kpi-card";
import InvestmentBreakdownChart from "@/components/investment-breakdown-chart";
import { financeData } from "@/lib/data";
import { cn, formatCurrency } from "@/lib/utils";

export default function InvestmentPage() {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">投资专题</h2>
      <KpiCard
        title="投资目标进度"
        value={financeData.investment_details.total_investment}
        target={financeData.asset_goals.investments}
      />
      <Card>
        <CardTitle>A股持仓明细</CardTitle>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-muted">
              <tr>
                <th className="pb-2">券商</th>
                <th className="pb-2">标的</th>
                <th className="pb-2">持仓数</th>
                <th className="pb-2">总成本</th>
                <th className="pb-2">当前市值</th>
                <th className="pb-2">盈亏</th>
                <th className="pb-2">账户余额</th>
              </tr>
            </thead>
            <tbody>
              {financeData.investment_details.a_shares.map((item) => {
                const profit = item.market_value - item.cost;
                return (
                  <tr key={`${item.broker}-${item.stock}`} className="border-t border-border">
                    <td className="py-2">{item.broker}</td>
                    <td className="py-2">{item.stock}</td>
                    <td className="py-2">{item.shares}</td>
                    <td className="py-2">{formatCurrency(item.cost)}</td>
                    <td className="py-2">{formatCurrency(item.market_value)}</td>
                    <td className={cn("py-2 font-medium", profit >= 0 ? "text-danger" : "text-success")}>
                      {profit >= 0 ? "+" : ""}
                      {formatCurrency(profit)}
                    </td>
                    <td className="py-2">{formatCurrency(item.cash_balance)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
      <Card>
        <CardTitle>投资构成分析</CardTitle>
        <InvestmentBreakdownChart />
      </Card>
    </section>
  );
}
