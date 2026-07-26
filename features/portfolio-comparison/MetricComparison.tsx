import { Panel } from "@/components/ui/panel";

function MetricComparison() {
  return (
    <Panel>
      <h2 className="font-semibold text-xl mb-4">Metric Comparison</h2>
      <table className="w-full">
        <thead>
          <tr className="border-b text-left">
            <th className="py-3">Metric</th>
            <th>Growth</th>
            <th>Dividend</th>
            <th>Better</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b">
            <td className="py-3">Return</td>
            <td>14%</td>
            <td>8%</td>
            <td>Growth</td>
          </tr>
          <tr className="border-b">
            <td className="py-3">Volatility</td>
            <td>18%</td>
            <td>10%</td>
            <td>Dividend</td>
          </tr>
          <tr>
            <td className="py-3">Sharpe Ratio</td>
            <td>1.42</td>
            <td>1.18</td>
            <td>Growth</td>
          </tr>
        </tbody>
      </table>
    </Panel>
  );
}

export default MetricComparison;
