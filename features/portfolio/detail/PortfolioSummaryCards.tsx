import { Panel } from "@/components/ui/panel";
import { PortfolioSummary } from "./portfolio-detail.types";

function PortfolioSummaryCards({ summary }: { summary: PortfolioSummary }) {
  const portfolios = [
    {
      label: "Current Value",
      value: summary.current_value,
    },
    {
      label: "Initial Investment",
      value: summary.initial_investment,
    },
    {
      label: "Net Profit",
      value: summary.net_profit,
    },
    {
      label: "Expected Return",
      value: summary.expected_return,
    },
    {
      label: "Volatility",
      value: summary.volatility,
    },
    {
      label: "Probability of Loss",
      value: summary.probability_of_loss,
    },
  ];
  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 mt-8">
      {portfolios.map((portfolio) => (
        <Panel key={portfolio.label}>
          <h2 className="text-sm text-slate-500">{portfolio.label}</h2>
          <p className="text-3xl font-bold">{portfolio.value}</p>
        </Panel>
      ))}
    </div>
  );
}

export default PortfolioSummaryCards;
