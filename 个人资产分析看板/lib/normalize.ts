import { financeData } from "@/lib/data";
import type { FinanceData, HistoricalTrend, MonthlyStat, StockHolding } from "@/lib/types";

const toNumber = (value: unknown, fallback = 0) => {
  const num = typeof value === "number" ? value : Number(value);
  return Number.isFinite(num) ? num : fallback;
};

const toStringValue = (value: unknown, fallback = "") => (typeof value === "string" ? value : fallback);

export function normalizeFinanceData(input: unknown): FinanceData {
  if (!input || typeof input !== "object") {
    return financeData;
  }

  const raw = input as Partial<FinanceData> & Record<string, unknown>;
  const rawGoals = (raw.asset_goals ?? {}) as Record<string, unknown>;
  const rawInvestment = (raw.investment_details ?? {}) as Record<string, unknown>;

  const monthlyStats = Array.isArray(raw.monthly_stats) ? raw.monthly_stats : [];
  const historicalTrend = Array.isArray(raw.historical_trend) ? raw.historical_trend : [];
  const aShares = Array.isArray(rawInvestment.a_shares) ? rawInvestment.a_shares : [];

  const normalizedMonthlyStats: MonthlyStat[] =
    monthlyStats.map((item) => {
      const row = item as Record<string, unknown>;
      const percentageRaw = row.percentage;
      return {
        account: toStringValue(row.account),
        category: toStringValue(row.category),
        amount: toNumber(row.amount),
        percentage: percentageRaw == null ? null : toNumber(percentageRaw)
      };
    }) || [];

  const normalizedTrend: HistoricalTrend[] =
    historicalTrend.map((item) => {
      const row = item as Record<string, unknown>;
      return {
        date: toStringValue(row.date),
        cash: toNumber(row.cash),
        savings: toNumber(row.savings),
        investments: toNumber(row.investments),
        total: toNumber(row.total)
      };
    }) || [];

  const normalizedShares: StockHolding[] =
    aShares.map((item) => {
      const row = item as Record<string, unknown>;
      return {
        broker: toStringValue(row.broker),
        stock: toStringValue(row.stock),
        cost: toNumber(row.cost),
        shares: toNumber(row.shares),
        market_value: toNumber(row.market_value),
        cash_balance: toNumber(row.cash_balance),
        total: toNumber(row.total)
      };
    }) || [];

  return {
    current_date: toStringValue(raw.current_date, financeData.current_date),
    total_asset: toNumber(raw.total_asset, financeData.total_asset),
    asset_goals: {
      cash: toNumber(rawGoals.cash, financeData.asset_goals.cash),
      savings: toNumber(rawGoals.savings, financeData.asset_goals.savings),
      investments: toNumber(rawGoals.investments, financeData.asset_goals.investments),
      total: toNumber(rawGoals.total, financeData.asset_goals.total)
    },
    monthly_stats: normalizedMonthlyStats.length ? normalizedMonthlyStats : financeData.monthly_stats,
    historical_trend: normalizedTrend.length ? normalizedTrend : financeData.historical_trend,
    investment_details: {
      a_shares: normalizedShares,
      total_investment: toNumber(rawInvestment.total_investment, financeData.investment_details.total_investment)
    }
  };
}
