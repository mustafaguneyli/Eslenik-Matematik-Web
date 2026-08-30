import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type StatTileProps = {
  label: string;
  value: string;
  icon: LucideIcon;
  tone?: "blue" | "violet" | "amber" | "emerald" | "zinc";
  className?: string;
};

const tones = {
  blue: "from-blue-500/12 to-blue-500/4 text-blue-700 ring-blue-500/15",
  violet: "from-violet-500/12 to-violet-500/4 text-violet-700 ring-violet-500/15",
  amber: "from-amber-500/12 to-amber-500/4 text-amber-800 ring-amber-500/15",
  emerald: "from-emerald-500/12 to-emerald-500/4 text-emerald-700 ring-emerald-500/15",
  zinc: "from-zinc-500/10 to-zinc-500/4 text-zinc-700 ring-zinc-500/10",
};

export function StatTile({ label, value, icon: Icon, tone = "zinc", className }: StatTileProps) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-[22px] bg-gradient-to-br p-[1px] ring-1 transition duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)]",
        tones[tone],
        className,
      )}
    >
      <div className="relative flex h-full flex-col justify-between rounded-[21px] bg-white/90 px-4 py-4 backdrop-blur-sm">
        <div className="flex items-start justify-between gap-3">
          <p className="text-xs font-medium text-[var(--muted)]">{label}</p>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-white to-zinc-50 shadow-sm ring-1 ring-black/[0.04]">
            <Icon className="h-4 w-4" />
          </span>
        </div>
        <p className="mt-4 font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          {value}
        </p>
      </div>
    </div>
  );
}
