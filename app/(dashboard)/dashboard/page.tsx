import AIPortfolioInsight from "@/features/dashboard/components/AIPortfolioInsight";
import AssetAllocation from "@/features/dashboard/components/AssetAllocation";
import DashboardHeader from "@/features/dashboard/components/DashboardHeader";
import MetricsInfo from "@/features/dashboard/components/MetricsInfo";
import PortfolioHoldings from "@/features/dashboard/components/PortfolioHoldings";
import PortfolioPerformance from "@/features/dashboard/components/PortfolioPerformance";
import { getDashboard } from "@/services/server/dashboard.server";

async function DashboardPage() {
  const dashboard = await getDashboard();

  return (
    <>
      <DashboardHeader />

      <MetricsInfo summary={dashboard.summary} />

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
