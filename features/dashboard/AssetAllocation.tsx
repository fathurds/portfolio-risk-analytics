import { Panel } from "@/components/ui/panel";
import React from "react";

function AssetAllocation() {
  return (
    <Panel>
      <h2 className="font-semibold text-lg">Asset Allocation</h2>

      <div className="h-56 mt-6 rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400">
        RECHARTS PIE CHART
      </div>

      <div className="space-y-3 mt-6">
        <div className="flex justify-between">
          <span>Technology</span>
          <span>40%</span>
        </div>
        <div className="flex justify-between">
          <span>Healthcare</span>
          <span>25%</span>
        </div>
        <div className="flex justify-between">
          <span>ETF</span>
          <span>20%</span>
        </div>
        <div className="flex justify-between">
          <span>Cash</span>
          <span>15%</span>
        </div>
      </div>
    </Panel>
  );
}

export default AssetAllocation;
