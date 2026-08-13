import { Button } from "@/components/ui/button";
import { PortfolioHeader } from "./portfolio-detail.types";

function PortfolioDetailHeader({ headerData }: { headerData: PortfolioHeader }) {
  return (
    <div className="flex justify-between items-center flex-wrap gap-4">
      <div>
        <a className="text-indigo-600 text-sm" href="#">
          ← Back to Dashboard
        </a>
        <h1 className="text-4xl font-bold mt-2">{headerData.name}</h1>
        <div className="flex gap-2 mt-3">
          <span className="px-3 py-1 bg-yellow-100 rounded-full text-yellow-700 text-sm">
            {headerData.risk_level}
          </span>
          <span className="px-3 py-1 bg-indigo-100 rounded-full text-indigo-700 text-sm">
            {headerData.description}
          </span>
        </div>
      </div>
      <div className="flex gap-3">
        <Button variant={"secondary"}>Export PDF</Button>
        <Button>Run Simulation</Button>
      </div>
    </div>
  );
}

export default PortfolioDetailHeader;
