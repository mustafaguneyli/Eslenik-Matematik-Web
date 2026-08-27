import * as React from "react";

import { cn } from "@/lib/utils";

export function Select({ className, children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "h-11 w-full rounded-2xl border border-[var(--border)] bg-white px-4 text-sm text-[var(--foreground)] shadow-[inset_0_1px_2px_rgba(15,23,42,0.02)] outline-none transition focus:border-[#8db0ff] focus:ring-4 focus:ring-[#d8e6ff]",
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
}
