import { Panel } from "@/components/ui/panel";

function Distribution() {
  return (
    <Panel>
      <h2 className="font-semibold">Distribution</h2>
      <p className="text-chart-2 text-sm">
        Final Portfolio Value after 10 Years
      </p>
      <div className="h-64 mt-5 border-2 border-dashed rounded-xl flex items-center justify-center text-slate-400">
        RECHARTS HISTOGRAM
      </div>
    </Panel>
  );
}

export default Distribution;
