import AssetAllocation from "@/features/portfolio/detail/AssetAllocation";
import PortfolioDetailHeader from "@/features/portfolio/detail/PortfolioDetailHeader";
import PortfolioGrowth from "@/features/portfolio/detail/PortfolioGrowth";
import PortfolioHoldings from "@/features/portfolio/detail/PortfolioHoldings";
import PortfolioList from "@/features/portfolio/detail/PortfolioList";
import RiskMetrics from "@/features/portfolio/detail/RiskMetrics";

function PortfolioDetailPage() {
  return (
    <>
      <PortfolioDetailHeader />

      <PortfolioList />

      <PortfolioGrowth />

      <div className="grid lg:grid-cols-3 gap-6 mt-8">
        <PortfolioHoldings className="lg:col-span-2" />
        <div className="space-y-6">
          <AssetAllocation />
          <RiskMetrics />
        </div>
      </div>
    </>
  );
}

export default PortfolioDetailPage;
