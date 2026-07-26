import AppSelect from "@/components/common/AppSelect";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Panel } from "@/components/ui/panel";

function Parameters() {
  return (
    <Panel>
      <h2 className="font-semibold mb-4">Parameters</h2>
      <div className="space-y-4">
        <Input placeholder="Initial Investment" className="h-12" />
        <Input placeholder="Expected Return (%)" className="h-12" />
        <Input placeholder="Volatility (%)" className="h-12" />
        <AppSelect
          options={[
            {
              value: "10",
              label: "10 Years",
            },
          ]}
        />
        <AppSelect
          options={[
            {
              value: "100",
              label: "100 Simulations",
            },
            {
              value: "1000",
              label: "1.000 Simulations",
            },
            {
              value: "10000",
              label: "10.000 Simulations",
            },
          ]}
        />
      </div>
      <Button className="w-full">
        Run Simulation
      </Button>
    </Panel>
  );
}

export default Parameters;
