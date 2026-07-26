import AppSelect, { SelectOption } from "@/components/common/AppSelect";
import { Input } from "@/components/ui/input";
import { Panel } from "@/components/ui/panel";

type RiskStatus = "low" | "moderate" | "high";

const riskOptions: SelectOption<RiskStatus>[] = [
  { label: "Low", value: "low" },
  { label: "Moderate", value: "moderate" },
  { label: "High", value: "high" },
];

function PortfolioFilter() {
  return (
    <Panel>
      <div className="grid grid-cols-12 gap-4">
        <Input placeholder="Search portfolio..." className="col-span-8" />
        <AppSelect options={riskOptions} triggerClassName="col-span-2" placeholder="Risk..." />
        <AppSelect
          placeholder="Sort by..."
          triggerClassName="col-span-2"
          options={[
            {
              label: "Sort by Value",
              value: "value",
            },
            {
              label: "Sort by Return",
              value: "return",
            },
            {
              label: "Sort by Name",
              value: "name",
            },
          ]}
        />
      </div>
    </Panel>
  );
}

export default PortfolioFilter;
