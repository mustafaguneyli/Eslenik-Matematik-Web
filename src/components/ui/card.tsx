import type { ComponentPropsWithoutRef, ReactNode } from "react";

import { cn } from "@/lib/utils";

type CardProps = ComponentPropsWithoutRef<"div"> & {
  children: ReactNode;
  variant?: "default" | "elevated" | "feature";
  interactive?: boolean;
};

export function Card({ className, children, variant = "default", interactive = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-card)] p-8",
        variant === "default" && "card-surface border border-[var(--border)]",
        variant === "elevated" && "card-surface border border-white/70 shadow-[var(--shadow)]",
        variant === "feature" && "feature-spotlight card-surface border border-white/70 shadow-[var(--shadow-soft)]",
        interactive && "card-interactive",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
