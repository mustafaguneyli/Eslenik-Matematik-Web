import * as React from "react";

import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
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
    "inline-flex items-center justify-center gap-2 rounded-2xl font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-60",
    "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#d8e6ff]",
    variant === "primary" &&
      "bg-[var(--primary)] text-white shadow-[0_12px_28px_rgba(37,99,235,0.22)] hover:-translate-y-0.5 hover:bg-[#1d4ed8]",
    variant === "secondary" && "bg-[var(--primary-soft)] text-[var(--primary)] hover:bg-[#dce7ff]",
    variant === "ghost" && "bg-white text-[var(--foreground)] ring-1 ring-[var(--border)] hover:bg-[var(--surface)]",
    variant === "danger" && "bg-[var(--danger)] text-white hover:bg-[#b91c1c]",
    size === "sm" && "h-10 px-4 text-sm",
    size === "md" && "h-11 px-5 text-sm",
    size === "lg" && "h-[52px] px-6 text-base",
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
