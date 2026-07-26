import AppSelect from "@/components/common/AppSelect";
import AssetAllocation from "@/features/portfolio-comparison/AssetAllocation";
import MetricComparison from "@/features/portfolio-comparison/MetricComparison";
import MetricsInfo from "@/features/portfolio-comparison/MetricsInfo";
import PerformanceComparison from "@/features/portfolio-comparison/PerformanceComparison";
import PortfolioComparisonHeader from "@/features/portfolio-comparison/PortfolioComparisonHeader";
import PortfolioSelector from "@/features/portfolio-comparison/PortfolioSelector";
import RiskMetrics from "@/features/portfolio-comparison/RiskMetrics";

function PortfolioComparisonPage() {
  return (
    <>
      <PortfolioComparisonHeader />

      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        <PortfolioSelector title="Portfolio A" />
        <PortfolioSelector title="Portfolio B" />
      </div>

      <MetricsInfo />

      <PerformanceComparison />

      <div className="grid lg:grid-cols-2 gap-6 mt-8">
        <AssetAllocation />
        <RiskMetrics />
      </div>

      <MetricComparison />
    </>
  );
}

export default PortfolioComparisonPage;
