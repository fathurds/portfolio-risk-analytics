import { Panel } from "@/components/ui/panel";
import React from "react";

function PortfolioHoldings({ className }: { className?: string }) {
  return (
    <Panel className={className}>
      <div className="flex justify-between items-center mb-5">
        <h2 className="font-semibold text-lg">Portfolio Holdings</h2>
        <button className="text-indigo-600">View All</button>
      </div>

      <table className="w-full">
        <thead className="border-b">
          <tr className="text-left text-slate-500">
            <th className="pb-3">Asset</th>
            <th className="pb-3">Weight</th>
            <th className="pb-3">Value</th>
            <th className="pb-3">Return</th>
            <th className="pb-3">Risk</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b">
            <td className="py-4">Apple</td>
            <td>30%</td>
            <td>$320K</td>
            <td className="text-green-600">18%</td>
            <td>Low</td>
          </tr>
          <tr className="border-b">
            <td className="py-4">Microsoft</td>
            <td>25%</td>
            <td>$270K</td>
            <td className="text-green-600">16%</td>
            <td>Low</td>
          </tr>
          <tr className="border-b">
            <td className="py-4">NVIDIA</td>
            <td>20%</td>
            <td>$210K</td>
            <td className="text-green-600">28%</td>
            <td>High</td>
          </tr>
          <tr>
            <td className="py-4">Cash</td>
            <td>25%</td>
            <td>$250K</td>
            <td>-</td>
            <td>Very Low</td>
          </tr>
        </tbody>
      </table>
    </Panel>
  );
}

export default PortfolioHoldings;
