import { Button } from "@/components/ui/button";

function PortfolioHeader() {
  return (
    <div className="flex flex-wrap justify-between items-center gap-4">
      <div>
        <p className="text-slate-500">Portfolio Management</p>
        <h1 className="text-4xl font-bold mt-2">My Portfolios</h1>
        <p className="text-slate-500 mt-2">
          Manage and analyze your investment portfolios.
        </p>
      </div>

      <div className="flex gap-3">
        <Button variant={"secondary"}>Compare Selected</Button>
        <Button>+ Create Portfolio</Button>
      </div>
    </div>
  );
}

export default PortfolioHeader;
