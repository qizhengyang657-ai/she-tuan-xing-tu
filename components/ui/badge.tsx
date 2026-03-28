import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Badge({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-muted-foreground ring-1 ring-border",
        className
      )}
    >
      {children}
    </span>
  );
}
