import PortfolioBulkAction from "@/features/portfolio/PortfolioBulkAction";
import PortfolioFilter from "@/features/portfolio/PortfolioFilter";
import PortfolioHeader from "@/features/portfolio/PortfolioHeader";
import PortfolioList from "@/features/portfolio/PortfolioList";

function PortfolioPage() {
  return (
    <>
      <PortfolioHeader />

      <PortfolioFilter />

      <PortfolioList />

      <PortfolioBulkAction />
    </>
  );
}

export default PortfolioPage;
