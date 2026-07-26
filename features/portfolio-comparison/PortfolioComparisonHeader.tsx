import { Button } from "@/components/ui/button";

function PortfolioComparisonHeader() {
  return (
    <div className="flex justify-between items-center flex-wrap gap-4">
      <div>
        <h1 className="text-4xl font-bold mt-2">Portfolio Comparison</h1>
        <p className="text-slate-500">Compare performance and risk.</p>
      </div>
      <div className="flex gap-3">
        <Button size={"lg"} variant={"secondary"}>
          Export
        </Button>
        <Button size={"lg"}>Compare</Button>
      </div>
    </div>
  );
}

export default PortfolioComparisonHeader;
