import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<"div"> & {
  children: ReactNode;
}) {
  return (
    <div className={cn("card-surface rounded-[var(--radius-card)] p-6", className)} {...props}>
      {children}
    </div>
  );
}
