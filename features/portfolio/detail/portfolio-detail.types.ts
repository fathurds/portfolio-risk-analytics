export interface PortfolioHeader {
  id: number;

  name: string;

  description: string;

  risk_level: "Low" | "Moderate" | "High";

  updated_at: string;
}

export interface PortfolioSummary {
  current_value: number;
  initial_investment: number;
  net_profit: number;
  expected_return: number;
  volatility: number;
  probability_of_loss: number;
}

export interface PerformancePoint {
  month: string;

  portfolio: number;
}

export interface Holding {
  id: number;

  symbol: string;

  name: string;

  sector: string;

  allocation: number;

  shares: number;

  average_price: number;

  current_price: number;

  market_value: number;

  annual_return: number;

  risk_score: number;
  risk_level: string;
}

export interface AssetAllocation {
  asset: string;

  percentage: number;
}

export interface RiskMetric {
  title: string;

  value: string;

  description: string;
}

export interface PortfolioDetail {
  header: PortfolioHeader;

  summary: PortfolioSummary;

  performance: PerformancePoint[];

  holdings: Holding[];

  asset_allocation: AssetAllocation[];

  risk_metrics: RiskMetric[];
}
