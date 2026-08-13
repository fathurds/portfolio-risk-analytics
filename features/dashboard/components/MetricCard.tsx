import { Panel } from "@/components/ui/panel";
import { MetricCard as MetricCardTypes } from "../builders/metric.builders";
import { cn } from "@/lib/utils";

interface Props {
  metric: MetricCardTypes;
}

export default function MetricCard({ metric }: Props) {
  return (
    <Panel>
      <p className="text-sm text-slate-500">{metric.title}</p>

      <h2 className="mt-2 text-3xl font-bold">{metric.value}</h2>

      <span
        className={cn(
          "inline-flex mt-4 rounded-full px-3 py-1 text-sm",

          metric.status === "info" && "bg-indigo-100 text-indigo-700",

          metric.status === "warning" && "bg-yellow-100 text-yellow-700",

          metric.status === "danger" && "bg-red-100 text-red-700",

          metric.status === "success" && "bg-green-100 text-green-700",
        )}
      >
        {metric.subtitle}
      </span>
    </Panel>
  );
}
