import * as React from "react";
import { cn } from "@/lib/utils";

export function Panel({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("rounded-2xl border bg-white p-5", className)}
      {...props}
    >
      {children}
    </div>
  );
}
