import { buttonVariants } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface Portfolio {
  id: number;
  title: string;
  description: string;
  current_value: string;
  annual_return: string;
  risk_status: string;
  risk_score: number;
}

const portfolios: Portfolio[] = [
  {
    id: 1,
    title: "Growth Portfolio",
    description: "Technology Fokus",
    current_value: "$452K",
    annual_return: "+14%",
    risk_status: "Moderate",
    risk_score: 72,
  },
  {
    id: 2,
    title: "Dividend Portfolio",
    description: "Income Strategy",
    current_value: "$280K",
    annual_return: "+9%",
    risk_status: "Low",
    risk_score: 41,
  },
];

function PortfolioList() {
  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">
      {portfolios.map((portfolio) => (
        <div
          key={portfolio.id}
          className="bg-white rounded-2xl border p-6 hover:shadow-lg transition"
        >
          <div className="flex justify-between">
            <div>
              <h2 className="text-xl font-bold">{portfolio.title}</h2>
              <p className="text-slate-500 text-sm">{portfolio.description}</p>
            </div>
            <Checkbox className="size-5" />
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6">
            <div>
              <p className="text-slate-500 text-sm">Current Value</p>
              <h3 className="font-bold text-2xl">{portfolio.current_value}</h3>
            </div>
            <div>
              <p className="text-slate-500 text-sm">Return</p>
              <h3 className="font-bold text-green-600 text-2xl">
                {portfolio.annual_return}
              </h3>
            </div>
          </div>

          <div className="mt-6 h-28 rounded-xl border-2 border-dashed flex items-center justify-center text-slate-400">
            RECHARTS SPARKLINE
          </div>

          <div className="flex justify-between mt-6 text-sm">
            <span
              className={cn(
                "px-3 py-1 rounded-full",
                portfolio.risk_status === "moderate" &&
                  "bg-yellow-100 text-yellow-700",
                portfolio.risk_status === "low" &&
                  "bg-green-100 text-green-700",
              )}
            >
              {portfolio.risk_status}
            </span>
            <span>
              Risk Score: <b>{portfolio.risk_score}</b>
            </span>
          </div>

          <Link
            href={"/portfolio/1"}
            className={buttonVariants({
              variant: "default",
              size: "lg",
              className: "w-full",
            })}
          >
            View Detail →
          </Link>
        </div>
      ))}

      <div className="bg-white rounded-2xl border border-dashed border-indigo-300 p-6 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center text-3xl text-indigo-600">
          +
        </div>
        <h2 className="font-bold text-xl mt-5">Create Portfolio</h2>
        <p className="text-slate-500 my-3">
          Build a new investment portfolio for simulation and analysis.
        </p>
        <Link
          href={"/porfolio/add"}
          className={buttonVariants({
            variant: "default",
            size: "lg",
          })}
        >
          Create Now
        </Link>
      </div>
    </div>
  );
}

export default PortfolioList;
