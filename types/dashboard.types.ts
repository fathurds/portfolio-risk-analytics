export interface DashboardSummary {
  portfolio_value: {
    value: number;
    change: number;
  };

  expected_return: {
    value: number;
    period: string;
  };

  risk_score: {
    value: number;
    level: string;
  };

  probability_of_loss: {
    value: number;
    level: string;
  };

  sharpe_ratio: {
    value: number;
    rating: string;
  };

  diversification: {
    value: number;
    level: string;
  };
}

export interface AssetAllocation {
  asset: string;
  percentage: number;
}

export interface PerformancePoint {
  month: string;
  portfolio: number;
}

export interface RecentSimulation {
  id: number;
  name: string;
  expectedReturn: number;
  probabilityOfLoss: number;
  var95: number;
  createdAt: string;
}

export interface Dashboard {
  summary: DashboardSummary;
  asset_allocation: AssetAllocation[];
  performance: PerformancePoint[];
}
