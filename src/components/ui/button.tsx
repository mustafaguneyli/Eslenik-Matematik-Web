import * as React from "react";

import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "accent";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  asChild = false,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition duration-200 disabled:cursor-not-allowed disabled:opacity-60",
    "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[rgba(37,99,235,0.16)]",
    variant === "primary" &&
      "bg-[var(--primary)] text-white shadow-[0_1px_2px_rgba(9,9,11,0.12)] hover:bg-[#27272a]",
    variant === "accent" &&
      "bg-gradient-to-r from-[#1d4ed8] to-[#2563eb] text-white shadow-[0_8px_24px_rgba(37,99,235,0.28)] hover:brightness-105",
    variant === "secondary" && "bg-[var(--primary-soft)] text-[var(--foreground)] hover:bg-[#e4e4e7]",
    variant === "ghost" &&
      "bg-white/80 text-[var(--foreground)] shadow-[0_1px_2px_rgba(9,9,11,0.04)] ring-1 ring-[var(--border)] hover:bg-[#f4f4f5]",
    variant === "danger" && "bg-[var(--danger)] text-white hover:bg-[#b91c1c]",
    size === "sm" && "h-9 px-3.5 text-sm",
    size === "md" && "h-10 px-4 text-sm",
    size === "lg" && "h-12 px-6 text-[15px]",
    className,
  );

  if (asChild) {
    if (!React.isValidElement(children)) return null;

    const child = children as React.ReactElement<{ className?: string }>;

    return React.cloneElement(child, {
      ...(props as Record<string, unknown>),
      className: cn(classes, child.props.className),
    });
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
