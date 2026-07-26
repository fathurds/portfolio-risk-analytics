import { Button } from "@/components/ui/button";

function DashboardHeader() {
  return (
    <div className="flex flex-wrap justify-between gap-5 items-center">
      <div>
        <p className="text-slate-500">Good Morning 👋</p>
        <h1 className="text-4xl font-bold mt-2">Portfolio Risk Analytics</h1>
        <p className="text-slate-500 mt-3">
          Monitor investment performance and financial risk.
        </p>
      </div>

      <Button size="lg">+ New Simulation</Button>
    </div>
  );
}

export default DashboardHeader;
