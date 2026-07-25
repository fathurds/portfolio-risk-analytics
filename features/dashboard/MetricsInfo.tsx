import { Panel } from "@/components/ui/panel";
import { cn } from "@/lib/utils";

interface Metric {
  title: string;
  value: string;
  info: string;
  status: "positive" | "warning" | "negative" | "neutral";
}

const metrics: Metric[] = [
  {
    title: "Portfolio Value",
    value: "$1.25M",
    info: "▲ 12.8%",
    status: "positive",
  },
  {
    title: "Expected Return",
    value: "12.3%",
    info: "Annual",
    status: "neutral",
  },
  {
    title: "Risk Score",
    value: "72",
    info: "Moderate",
    status: "warning",
  },
  {
    title: "Probability of Loss",
    value: "8.4%",
    info: "Medium",
    status: "negative",
  },
  {
    title: "Sharpe Ratio",
    value: "1.42",
    info: "Excellent",
    status: "positive",
  },
  {
    title: "Diversification",
    value: "84%",
    info: "Healthy",
    status: "positive",
  },
];

function MetricsInfo({ className }: { className?: string }) {
  return (
    <div className={cn("grid md:grid-cols-2 xl:grid-cols-3 gap-5", className)}>
      {metrics.map((metric) => (
        <Panel key={metric.title}>
          <p className="text-sm text-slate-500">{metric.title}</p>
          <h2 className="text-3xl font-bold mt-2">{metric.value}</h2>
          <span
            className={cn(
              "inline-flex mt-4 rounded-full px-3 py-1 text-sm",
              metric.status === "neutral" && "bg-indigo-100 text-indigo-700",
              metric.status === "warning" && "bg-yellow-100 text-yellow-700",
              metric.status === "negative" && "bg-red-100 text-red-700",
              metric.status === "positive" && "bg-green-100 text-green-700",
            )}
          >
            {metric.info}
          </span>
        </Panel>
      ))}
    </div>
  );
}

export default MetricsInfo;
