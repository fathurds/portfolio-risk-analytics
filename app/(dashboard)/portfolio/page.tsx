import PortfolioBulkAction from "@/features/portfolio/PortfolioBulkAction";
import PortfolioFilter from "@/features/portfolio/PortfolioFilter";
import PortfolioHeader from "@/features/portfolio/PortfolioHeader";
import PortfolioList from "@/features/portfolio/PortfolioList";
import { getPortfolio } from "@/services/server/portfolio.server";

async function PortfolioPage() {
  const data = await getPortfolio();

  return (
    <>
      <PortfolioHeader />

      <PortfolioFilter />

      <PortfolioList portfolios={data.portfolios} />

      <PortfolioBulkAction />
    </>
  );
}

export default PortfolioPage;
