import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";

function PortfolioBulkAction() {
  return (
    <Panel>
      <h2 className="font-semibold text-lg">Bulk Actions</h2>
      <div className="flex flex-wrap gap-4 mt-5">
        <Button variant={"secondary"}>Compare Selected</Button>
        <Button variant={"secondary"}>Export</Button>
        <Button variant={"secondary"}>Delete</Button>
      </div>
    </Panel>
  );
}

export default PortfolioBulkAction;
