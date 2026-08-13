import { Dashboard } from "@/types/dashboard.types";

export const dashboardMock: Dashboard = {
  summary: {
    portfolio_value: {
      value: 12345,
      change: 12.8,
    },
    expected_return: {
      value: 12.4,
      period: "Annual",
    },
    risk_score: {
      value: 68,
      level: "Moderate",
    },
    probability_of_loss: {
      value: 8.3,
      level: "Low",
    },
    sharpe_ratio: {
      value: 1.42,
      rating: "Excellent",
    },
    diversification: {
      value: 84,
      level: "Healthy",
    },
  },
  asset_allocation: [
    {
      asset: "Equity",
      percentage: 45,
    },
    {
      asset: "Government Bonds",
      percentage: 30,
    },
    {
      asset: "Corporate Bonds",
      percentage: 15,
    },
    {
      asset: "Cash",
      percentage: 5,
    },
    {
      asset: "Alternative Investment",
      percentage: 5,
    },
  ],
  performance: [
    {
      month: "Jan",
      portfolio: 980000,
    },
    {
      month: "Feb",
      portfolio: 995000,
    },
    {
      month: "Mar",
      portfolio: 1015000,
    },
    {
      month: "Apr",
      portfolio: 1030000,
    },
  ],
};
