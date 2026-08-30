import * as React from "react";

import { cn } from "@/lib/utils";

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-xl border border-[var(--border)] bg-white px-4 text-sm text-[var(--foreground)] shadow-[0_1px_2px_rgba(9,9,11,0.03)] outline-none transition placeholder:text-zinc-400 focus:border-[rgba(37,99,235,0.45)] focus:ring-4 focus:ring-[rgba(37,99,235,0.12)]",
        className,
      )}
      {...props}
    />
  );
}
