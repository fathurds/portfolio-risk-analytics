import React from "react";

function MetricsInfo() {
  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
      <div className="bg-white border rounded-2xl p-5">
        <h3 className="text-sm">Expected</h3>
        <p className="text-2xl font-bold">$635K</p>
      </div>
      <div className="bg-white border rounded-2xl p-5">
        <h3 className="text-sm">Probability of Loss</h3>
        <p className="text-2xl font-bold">5%</p>
      </div>
      <div className="bg-white border rounded-2xl p-5">
        <h3 className="text-sm">Worst Case (5%)</h3>
        <p className="text-2xl font-bold text-red-600">$281K</p>
      </div>
      <div className="bg-white border rounded-2xl p-5">
        <h3 className="text-sm">Best Case (95%)</h3>
        <p className="text-2xl font-bold text-green-600">$598K</p>
      </div>
    </div>
  );
}

export default MetricsInfo;
