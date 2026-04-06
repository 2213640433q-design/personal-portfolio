export interface AssetGoals {
  cash: number;
  savings: number;
  investments: number;
  total: number;
}

export interface MonthlyStat {
  account: string;
  category: string;
  amount: number;
  percentage: number | null;
}

export interface HistoricalTrend {
  date: string;
  cash: number;
  savings: number;
  investments: number;
  total: number;
}

export interface StockHolding {
  broker: string;
  stock: string;
  cost: number;
  shares: number;
  market_value: number;
  cash_balance: number;
  total: number;
}

export interface InvestmentDetails {
  a_shares: StockHolding[];
  total_investment: number;
}

export interface FinanceData {
  current_date: string;
  total_asset: number;
  asset_goals: AssetGoals;
  monthly_stats: MonthlyStat[];
  historical_trend: HistoricalTrend[];
  investment_details: InvestmentDetails;
}
