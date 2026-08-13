import { cn } from "@/lib/utils";
import { DashboardSummary } from "@/types/dashboard.types";
import { buildMetricCards } from "../builders/metric.builders";
import MetricCard from "./MetricCard";

function MetricsInfo({
  className,
  summary,
}: {
  className?: string;
  summary: DashboardSummary;
}) {
  const metrics = buildMetricCards(summary);

  return (
    <div className={cn("grid md:grid-cols-2 xl:grid-cols-3 gap-5", className)}>
      {metrics.map((metric) => (
        <MetricCard key={metric.title} metric={metric} />
      ))}
    </div>
  );
}

export default MetricsInfo;
