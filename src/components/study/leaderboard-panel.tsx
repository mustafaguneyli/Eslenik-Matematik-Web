import { Crown, Medal, Trophy } from "lucide-react";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type LeaderboardEntry = {
  id: string;
  username: string;
  solved: number;
  successRate: number;
};

const podiumStyles = [
  {
    order: "lg:order-2",
    height: "lg:pt-10",
    icon: Crown,
    accent: "bg-[#fff5d6] text-[#b7791f] ring-[#fde68a]",
  },
  {
    order: "lg:order-1",
    height: "lg:pt-16",
    icon: Medal,
    accent: "bg-slate-100 text-slate-700 ring-slate-200",
  },
  {
    order: "lg:order-3",
    height: "lg:pt-20",
    icon: Trophy,
    accent: "bg-[#fff1ea] text-[#c2410c] ring-[#fed7aa]",
  },
];

export function LeaderboardPanel({
  title,
  description,
  entries,
  currentUserId,
  periodLabel,
}: {
  title: string;
  description?: string;
  entries: LeaderboardEntry[];
  currentUserId?: string;
  periodLabel: string;
}) {
  const podium = entries.slice(0, 3);
  const others = entries.slice(3, 10);

  return (
    <Card className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">{periodLabel}</p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--foreground)]">{title}</h2>
          {description ? <p className="mt-2 max-w-2xl text-sm leading-7 text-[var(--muted)]">{description}</p> : null}
        </div>
      </div>

      {podium.length ? (
        <div className="grid gap-4 lg:grid-cols-3 lg:items-end">
          {podium.map((entry, index) => {
            const style = podiumStyles[index];
            const Icon = style.icon;

            return (
              <div key={entry.id} className={cn("space-y-3", style.order, style.height)}>
                <div
                  className={cn(
                    "rounded-[30px] p-5 ring-1",
                    style.accent,
                    entry.id === currentUserId ? "shadow-[0_16px_36px_rgba(37,99,235,0.14)]" : "",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold">#{index + 1}</p>
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="mt-5 text-xl font-bold">{entry.username}</p>
                  <p className="mt-2 text-sm">{entry.solved} soru · %{Math.round(entry.successRate)} başarı</p>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--muted)]">
          Bu dönem için henüz sıralama verisi oluşmadı.
        </div>
      )}

      {others.length ? (
        <div className="space-y-3">
          {others.map((entry, index) => (
            <div
              key={entry.id}
              className={`flex flex-wrap items-center justify-between gap-3 rounded-3xl border px-4 py-4 ${
                entry.id === currentUserId ? "border-[var(--primary)] bg-[var(--primary-soft)]" : "border-[var(--border)] bg-white"
              }`}
            >
              <div>
                <p className="font-semibold text-[var(--foreground)]">
                  {index + 4}. {entry.username}
                </p>
                <p className="mt-1 text-sm text-[var(--muted)]">%{Math.round(entry.successRate)} başarı</p>
              </div>
              <p className="text-lg font-bold text-[var(--foreground)]">{entry.solved} soru</p>
            </div>
          ))}
        </div>
      ) : null}
    </Card>
  );
}
