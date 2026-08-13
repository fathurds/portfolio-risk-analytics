import { PortfolioDetail } from "@/features/portfolio/detail/portfolio-detail.types";
import { PortfolioPage } from "@/features/portfolio/portfolio.types";
import { portfolioDetailMock, portfolioMock } from "@/mocks/portfolio";

export async function getPortfolio(): Promise<PortfolioPage> {
  return Promise.resolve(portfolioMock);
}

export async function getPortfolioDetail(): Promise<PortfolioDetail> {
  return Promise.resolve(portfolioDetailMock);
}
