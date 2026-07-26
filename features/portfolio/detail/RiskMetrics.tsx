const metrics = [
  {
    label: "Risk Score",
    value: 72,
  },
  {
    label: "Sharpe Ratio",
    value: 1.42,
  },
  {
    label: "Beta",
    value: 1.18,
  },
  {
    label: "VaR",
    value: "-6.8%",
  },
  {
    label: "Volatility",
    value: "18%",
  },
];

function RiskMetrics() {
  return (
    <div className="bg-white rounded-2xl border p-6">
      <h2 className="font-semibold">Risk Metrics</h2>
      <div className="mt-4 space-y-3">
        {metrics.map((metric) => (
          <div key={metric.label} className="flex justify-between">
            <span>{metric.label}</span>
            <b>{metric.value}</b>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RiskMetrics;
