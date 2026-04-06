import type { FinanceData } from "@/lib/types";

export const financeData: FinanceData = {
  current_date: "2024-04-05",
  total_asset: 43964,
  asset_goals: { cash: 3500, savings: 12000, investments: 90000, total: 105500 },
  monthly_stats: [
    { account: "浦发银行", category: "现金", amount: 3023, percentage: 13.77 },
    { account: "兴业银行", category: "储蓄", amount: 18923, percentage: 86.22 },
    { account: "建设银行", category: "房租", amount: 3966, percentage: null },
    { account: "招商银行", category: "工资", amount: 0, percentage: 0 }
  ],
  historical_trend: [
    { date: "03.06", cash: 2153, savings: 5640, investments: 21748, total: 29541 },
    { date: "03.29", cash: 2040, savings: 3006, investments: 21748, total: 26794 },
    { date: "04.05", cash: 3023, savings: 18923, investments: 21748, total: 43964 }
  ],
  investment_details: {
    a_shares: [
      {
        broker: "华兴证券",
        stock: "长江电力",
        cost: 5323,
        shares: 200,
        market_value: 5428,
        cash_balance: 9779,
        total: 15207
      },
      {
        broker: "银河证券",
        stock: "北方稀土",
        cost: 4876.1,
        shares: 100,
        market_value: 5430,
        cash_balance: 1110,
        total: 6541
      }
    ],
    total_investment: 21748
  }
};
