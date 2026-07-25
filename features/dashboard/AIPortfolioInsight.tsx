import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";
import React from "react";

function AIPortfolioInsight() {
  return (
    <Panel>
      <h2 className="font-semibold text-lg">AI Portfolio Insight</h2>

      <div className="rounded-xl bg-indigo-50 border border-indigo-100 p-5 mt-5">
        <h3 className="font-semibold text-indigo-700">Recommendation</h3>

        <p className="text-sm mt-3 leading-7 text-slate-600">
          Your portfolio has good diversification. Technology exposure is
          relatively high. Consider increasing Healthcare or ETF allocation to
          reduce volatility.
        </p>
      </div>

      <div className="mt-6">
        <Button className="w-full" size={"lg"}>
          Generate New Insight
        </Button>
      </div>
    </Panel>
  );
}

export default AIPortfolioInsight;
