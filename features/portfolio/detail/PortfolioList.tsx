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
        <div key={portfolio.label} className="bg-white rounded-2xl border p-5">
          <h2 className="text-sm text-slate-500">{portfolio.label}</h2>
          <p className="text-3xl font-bold">{portfolio.value}</p>
        </div>
      ))}
    </div>
  );
}

export default PortfolioList;
