import { Panel } from "@/components/ui/panel";

const portfolios = [
  {
    label: "Current Value",
    value: "$452,300",
  },
  {
    label: "Initial Investment",
    value: "$300,000",
  },
  {
    label: "Net Profit",
    value: "$152,300",
  },
  {
    label: "Expected Return",
    value: "14%",
  },
  {
    label: "Volatility",
    value: "18%",
  },
  {
    label: "Probability of Loss",
    value: "7.8%",
  },
];

function PortfolioList() {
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

export default PortfolioList;
