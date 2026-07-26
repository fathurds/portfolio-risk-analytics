import { Panel } from "@/components/ui/panel";

const data = [
  {
    name: "Apple",
    allocation: 25,
    value: "$120K",
    return: 14,
    risk_status: "Low",
  },
  {
    name: "NVDIA",
    allocation: 20,
    value: "$110K",
    return: 28,
    risk_status: "High",
  },
  {
    name: "Microsoft",
    allocation: 18,
    value: "$90K",
    return: 18,
    risk_status: "Low",
  },
  {
    name: "ETF",
    allocation: 22,
    value: "$95K",
    return: 9,
    risk_status: "Low",
  },
];

function PortfolioHoldings({ className }: { className?: string }) {
  return (
    <Panel className={className}>
      <h2 className="font-semibold text-xl mb-4">Portfolio Holdings</h2>
      <table className="w-full">
        <thead>
          <tr className="border-b text-left text-slate-500">
            <th className="py-3">Asset</th>
            <th>Allocation</th>
            <th>Value</th>
            <th>Return</th>
            <th>Risk</th>
          </tr>
        </thead>
        <tbody>
          {data.map((asset, i) => (
            <tr className="border-b" key={i}>
              <td className="py-3">{asset.name}</td>
              <td>{asset.allocation}%</td>
              <td>{asset.value}</td>
              <td className="text-green-600">{asset.return}%</td>
              <td>{asset.risk_status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Panel>
  );
}

export default PortfolioHoldings;
