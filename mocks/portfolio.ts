import { PortfolioDetail } from "@/features/portfolio/detail/portfolio-detail.types";
import { PortfolioPage } from "@/features/portfolio/portfolio.types";

export const portfolioMock: PortfolioPage = {
  summary: {
    total_portfolios: 12,

    total_value: 1458200,

    average_return: 11.2,

    average_risk_score: 54,
  },

  portfolios: [
    {
      id: 1,

      name: "Growth Portfolio",

      description: "High-growth technology portfolio",

      current_value: 452000,

      annual_return: 14.2,

      volatility: 18.5,

      probability_of_loss: 8.3,

      sharpe_ratio: 1.42,

      diversification: 84,

      risk_score: 72,

      risk_level: "Moderate",

      assets: 12,

      updated_at: "2026-07-28",
    },

    {
      id: 2,

      name: "Dividend Portfolio",

      description: "Stable dividend income",

      current_value: 281000,

      annual_return: 8.4,

      volatility: 9.1,

      probability_of_loss: 3.1,

      sharpe_ratio: 1.83,

      diversification: 91,

      risk_score: 38,

      risk_level: "Low",

      assets: 18,

      updated_at: "2026-07-26",
    },
  ],
};

export const portfolioDetailMock: PortfolioDetail = {
  header: {
    id: 1,
    name: "Growth Portfolio",
    description: "High-growth technology focused portfolio",
    risk_level: "Moderate",
    updated_at: "",
  },
  summary: {
    current_value: 1234500,
    initial_investment: 1000000,
    net_profit: 234500,
    expected_return: 12.4,
    volatility: 18.4,
    probability_of_loss: 8.3,
  },
  performance: [
    {
      month: "Jan",
      portfolio: 950000,
    },
    {
      month: "Feb",
      portfolio: 980000,
    },
    {
      month: "Mar",
      portfolio: 1020000,
    },
    {
      month: "Apr",
      portfolio: 1080000,
    },
  ],
  holdings: [
    {
      id: 1,
      symbol: "AAPL",
      name: "Apple",
      sector: "Technology",
      allocation: 24,
      shares: 200,
      average_price: 185,
      current_price: 210,
      market_value: 42000,
      annual_return: 14.5,
      risk_level: "Moderate",
      risk_score: 7.2
    },
    {
      id: 2,
      symbol: "MSFT",
      name: "Microsoft",
      sector: "Technology",
      allocation: 18,
      shares: 120,
      average_price: 410,
      current_price: 445,
      market_value: 53400,
      annual_return: 11.2,
      risk_level: "Moderate",
      risk_score: 7.2
    },
  ],
  asset_allocation: [
    {
      asset: "Equity",
      percentage: 45,
    },
    {
      asset: "Government Bond",
      percentage: 30,
    },
    {
      asset: "Corporate Bond",
      percentage: 15,
    },
    {
      asset: "Cash",
      percentage: 10,
    },
  ],

  risk_metrics: [
    {
      title: "Volatility",
      value: "18.4%",
      description: "Annualized volatility",
    },
    {
      title: "VaR (95%)",
      value: "-6.2%",
      description: "Worst expected loss",
    },
    {
      title: "Beta",
      value: "1.14",
      description: "Market sensitivity",
    },
    {
      title: "Maximum Drawdown",
      value: "-11.8%",
      description: "Largest historical decline",
    },
  ],
};
