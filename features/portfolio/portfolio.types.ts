// features/portfolio/types.ts

export type RiskLevel = "Low" | "Moderate" | "High";

export interface PortfolioSummary {
  total_portfolios: number;
  total_value: number;
  average_return: number;
  average_risk_score: number;
}

export interface Portfolio {
  id: number;

  name: string;
  description: string;

  current_value: number;

  annual_return: number;

  volatility: number;

  probability_of_loss: number;

  sharpe_ratio: number;

  diversification: number;

  risk_score: number;
  risk_level: RiskLevel;

  assets: number;

  updated_at: string;
}

export interface PortfolioPage {
  summary: PortfolioSummary;
  portfolios: Portfolio[];
}
