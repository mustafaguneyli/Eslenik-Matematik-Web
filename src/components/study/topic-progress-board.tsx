import { TrendingUp } from "lucide-react";

import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress";

type TopicProgressItem = {
  label: string;
  value: number;
  subtitle?: string;
  helper?: string;
};

export function TopicProgressBoard({
  title,
  description,
  items,
  summaryLabel = "Genel Ortalama",
}: {
  title: string;
  description?: string;
  items: TopicProgressItem[];
  summaryLabel?: string;
}) {
  const safeItems = items.slice(0, 6);
  const average = safeItems.length
    ? Math.round(safeItems.reduce((sum, item) => sum + item.value, 0) / safeItems.length)
    : 0;

  return (
    <Card className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Konu Başarısı</p>
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">{title}</h2>
          {description ? <p className="max-w-2xl text-sm leading-7 text-[var(--muted)]">{description}</p> : null}
        </div>
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 text-right">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">{summaryLabel}</p>
          <p className="mt-2 flex items-center justify-end gap-2 text-3xl font-bold text-[var(--foreground)]">
            <TrendingUp className="h-5 w-5 text-[var(--primary)]" />
            %{average}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {safeItems.length ? (
          safeItems.map((item) => (
            <div key={item.label} className="rounded-3xl border border-[var(--border)] bg-white p-4">
              <div className="mb-3 flex items-start justify-between gap-4">
                <div>
                  <p className="font-semibold text-[var(--foreground)]">{item.label}</p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{item.subtitle ?? item.helper ?? "Gerçek performans verisi"}</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-[var(--foreground)]">%{item.value}</p>
                  {item.helper ? <p className="text-xs text-[var(--muted)]">{item.helper}</p> : null}
                </div>
              </div>
              <ProgressBar value={item.value} />
            </div>
          ))
        ) : (
          <div className="rounded-3xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--muted)]">
            Henüz yeterli veri oluşmadı. İlk çözümler geldikçe konu başarıların burada görünecek.
          </div>
        )}
      </div>
    </Card>
  );
}
