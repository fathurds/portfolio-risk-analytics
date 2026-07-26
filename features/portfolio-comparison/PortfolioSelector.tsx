import AppSelect from "@/components/common/AppSelect";
import { Panel } from "@/components/ui/panel";

function PortfolioSelector({ title }: { title: string }) {
  return (
    <Panel>
      <label className="text-sm">{title}</label>
      <AppSelect
        options={[
          {
            label: "Growth Portfolio",
            value: "Growth Portfolio",
          },
          {
            label: "Dividend Portfolio",
            value: "Dividend Portfolio",
          },
        ]}
      />
    </Panel>
  );
}

export default PortfolioSelector;
