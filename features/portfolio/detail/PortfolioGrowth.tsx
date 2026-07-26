import AppSelect from "@/components/common/AppSelect";

const years = [
  {
    label: "1Y",
    value: "1",
  },
  {
    label: "2Y",
    value: "2",
  },
  {
    label: "3Y",
    value: "3",
  },
];

function PortfolioGrowth() {
  return (
    <div className="mt-8 bg-white rounded-2xl border p-6">
      <div className="flex justify-between">
        <h2 className="font-semibold text-xl">Portfolio Growth</h2>
        <AppSelect
          options={years}
          defaultValue="1Y"
          triggerClassName="w-20"
          className="min-w-20"
        />
      </div>
      <div className="mt-6 h-80 border-2 border-dashed rounded-xl flex items-center justify-center text-slate-400">
        RECHARTS LINE CHART
      </div>
    </div>
  );
}

export default PortfolioGrowth;
