function MetricsInfo() {
  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">
      <div className="bg-white border rounded-2xl p-5">
        <p>Current Value</p>
        <h2 className="text-2xl font-bold">$452K vs $281K</h2>
      </div>
      <div className="bg-white border rounded-2xl p-5">
        <p>Return</p>
        <h2 className="text-2xl font-bold text-green-600">14% vs 8%</h2>
      </div>
      <div className="bg-white border rounded-2xl p-5">
        <p>Risk Score</p>
        <h2 className="text-2xl font-bold">72 vs 41</h2>
      </div>
      <div className="bg-white border rounded-2xl p-5">
        <p>Probability of Loss</p>
        <h2 className="text-2xl font-bold text-red-600">8% vs 3%</h2>
      </div>
    </div>
  );
}

export default MetricsInfo;
