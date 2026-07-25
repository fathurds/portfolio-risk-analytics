import { Panel } from "@/components/ui/panel";
import React from "react";

function PortfolioPerformance({ className }: { className?: string }) {
  return (
    <Panel className={className}>
      <div className="flex justify-between">
        <h2 className="font-semibold text-lg">Portfolio Performance</h2>
        <button className="text-indigo-600">View Report</button>
      </div>

      <div className="h-80 mt-6 rounded-xl border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400">
        RECHARTS LINE CHART
      </div>
    </Panel>
  );
}

export default PortfolioPerformance;
