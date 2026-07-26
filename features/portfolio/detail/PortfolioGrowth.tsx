import AppSelect from "@/components/common/AppSelect";
import { Panel } from "@/components/ui/panel";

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
    <Panel>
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
    </Panel>
  );
}

export default PortfolioGrowth;
