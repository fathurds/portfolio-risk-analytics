import { Button } from "@/components/ui/button";
import React from "react";

function PortfolioBulkAction() {
  return (
    <div className="mt-10 bg-white rounded-2xl border p-6">
      <h2 className="font-semibold text-lg">Bulk Actions</h2>
      <div className="flex flex-wrap gap-4 mt-5">
        <Button variant={"secondary"}>Compare Selected</Button>
        <Button variant={"secondary"}>Export</Button>
        <Button variant={"secondary"}>Delete</Button>
      </div>
    </div>
  );
}

export default PortfolioBulkAction;
