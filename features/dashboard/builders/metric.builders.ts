import { DashboardSummary } from "@/types/dashboard.types";

export type MetricStatus = "success" | "warning" | "danger" | "info";

export interface MetricCard {
  title: string;
  value: string;
  subtitle: string;
  status: MetricStatus;
}

export function buildMetricCards(summary: DashboardSummary): MetricCard[] {
  return [
    {
      title: "Portfolio Value",
      value: String(summary.portfolio_value.value),
      subtitle: `${summary.portfolio_value.change > 0 ? "+" : ""}${summary.portfolio_value.change}%`,
      status: summary.portfolio_value.change >= 0 ? "success" : "danger",
    },

    {
      title: "Expected Return",
      value: `${summary.expected_return.value}%`,
      subtitle: summary.expected_return.period,
      status: "info",
    },

    {
      title: "Risk Score",
      value: String(summary.risk_score.value),
      subtitle: summary.risk_score.level,
      status: "warning",
    },

    {
      title: "Probability of Loss",
      value: `${summary.probability_of_loss.value}%`,
      subtitle: summary.probability_of_loss.level,
      status:
        summary.probability_of_loss.value < 10
          ? "success"
          : summary.probability_of_loss.value < 20
            ? "warning"
            : "danger",
    },

    {
      title: "Sharpe Ratio",
      value: summary.sharpe_ratio.value.toFixed(2),
      subtitle: summary.sharpe_ratio.rating,
      status:
        summary.sharpe_ratio.value >= 2
          ? "success"
          : summary.sharpe_ratio.value >= 1
            ? "warning"
            : "danger",
    },

    {
      title: "Diversification",
      value: `${summary.diversification.value}%`,
      subtitle: summary.diversification.level,
      status:
        summary.diversification.value >= 70
          ? "success"
          : summary.diversification.value >= 40
            ? "warning"
            : "danger",
    },
  ];
}
