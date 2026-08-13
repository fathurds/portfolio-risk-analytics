import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";

function DashboardHeader() {
  return (
    <div className="flex flex-wrap justify-between gap-5 items-center">
      <div>
        <h1 className="text-4xl font-bold mt-2">Portfolio Risk Analytics</h1>
        <p className="text-slate-500 mt-3">
          Monitor investment performance and financial risk.
        </p>
      </div>

      <Link
        href="/risk-simulation"
        className={buttonVariants({
          size: "lg",
        })}
      >
        + New Simulation
      </Link>
    </div>
  );
}

export default DashboardHeader;
