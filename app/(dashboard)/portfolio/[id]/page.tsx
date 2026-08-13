import AssetAllocation from "@/features/portfolio/detail/AssetAllocation";
import PortfolioDetailHeader from "@/features/portfolio/detail/PortfolioDetailHeader";
import PortfolioGrowth from "@/features/portfolio/detail/PortfolioGrowth";
import PortfolioHoldings from "@/features/portfolio/detail/PortfolioHoldings";
import PortfolioSummaryCards from "@/features/portfolio/detail/PortfolioSummaryCards";
import RiskMetrics from "@/features/portfolio/detail/RiskMetrics";
import { getPortfolioDetail } from "@/services/server/portfolio.server";

async function PortfolioDetailPage() {
  const data = await getPortfolioDetail();

  return (
    <>
      <PortfolioDetailHeader headerData={data.header} />

      <PortfolioSummaryCards summary={data.summary} />

      <PortfolioGrowth />

      <div className="grid lg:grid-cols-3 gap-6 mt-8">
        <PortfolioHoldings className="lg:col-span-2" holdings={data.holdings} />
        <div className="space-y-6">
          <AssetAllocation />
          <RiskMetrics />
        </div>
      </div>
    </>
  );
}

export default PortfolioDetailPage;
