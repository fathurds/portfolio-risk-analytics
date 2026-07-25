import AIPortfolioInsight from "@/features/dashboard/AIPortfolioInsight";
import AssetAllocation from "@/features/dashboard/AssetAllocation";
import DashboardHeader from "@/features/dashboard/DashboardHeader";
import MetricsInfo from "@/features/dashboard/MetricsInfo";
import PortfolioHoldings from "@/features/dashboard/PortfolioHoldings";
import PortfolioPerformance from "@/features/dashboard/PortfolioPerformance";

function DashboardPage() {
  return (
    <>
      <DashboardHeader />

      <MetricsInfo />

      <div className="grid lg:grid-cols-3 gap-5">
        <PortfolioPerformance className="lg:col-span-2" />

        <AssetAllocation />

        <PortfolioHoldings className="lg:col-span-2" />

        <AIPortfolioInsight />
      </div>
    </>
  );
}

export default DashboardPage;
