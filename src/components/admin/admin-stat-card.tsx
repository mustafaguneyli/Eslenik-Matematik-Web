import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export function AdminStatCard({
  label,
  value,
  icon: Icon,
  tone = "default",
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
  tone?: "default" | "accent" | "success" | "warning";
}) {
  const tones = {
    default: "bg-[var(--surface)] text-[var(--primary)]",
    accent: "bg-[var(--accent-soft)] text-[var(--accent)]",
    success: "bg-emerald-50 text-emerald-700",
    warning: "bg-amber-50 text-amber-700",
  };

  return (
    <div className="w-full rounded-[18px] border border-[var(--border)] bg-white p-3 shadow-sm sm:p-4 lg:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-2xl lg:h-12 lg:w-12", tones[tone])}>
          <Icon className="h-4 w-4 lg:h-5 lg:w-5" />
        </div>
        <p className="text-right text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)] lg:text-xs">{label}</p>
      </div>
      <p className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)] sm:text-3xl lg:text-4xl">
        {value}
      </p>
    </div>
  );
}
