import Distribution from "@/features/risk-simulation/Distribution";
import MetricsInfo from "@/features/risk-simulation/MetricsInfo";
import Parameters from "@/features/risk-simulation/Parameters";
import RiskSimulationHeader from "@/features/risk-simulation/RiskSimulationHeader";
import PortfolioValueProjection from "@/features/risk-simulation/PortfolioValueProjection";

function RiskSimulationPage() {
  return (
    <>
      <RiskSimulationHeader />

      <div className="grid lg:grid-cols-3 gap-6 mt-8">
        <div className="space-y-6">
          <Parameters />
        </div>
        <div className="lg:col-span-2 space-y-6">
          <MetricsInfo />

          <PortfolioValueProjection />

          <Distribution />
        </div>
      </div>
    </>
  );
}

export default RiskSimulationPage;
