import { DistributionChart } from "@/components/distribution/distribution-chart";
import { Card } from "@/components/ui/card";

type DistributionItem = {
  id: string;
  label: string;
  questionCount: number;
  percentage: number;
  platformCount?: number;
};

export function DistributionBoard({
  title,
  description,
  items,
  total,
  chartVariant = "bars",
}: {
  title: string;
  description: string;
  items: DistributionItem[];
  total: number;
  chartVariant?: "donut" | "bars";
}) {
  const chartData = items.map((item) => ({
    label: item.label,
    value: item.questionCount,
    percentage: item.percentage,
  }));

  return (
    <Card className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Dağılım</p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">{title}</h2>
          <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{description}</p>
        </div>
        <div className="rounded-[20px] bg-[var(--surface)] px-4 py-3 text-right">
          <p className="text-xs font-medium text-[var(--muted)]">Toplam</p>
          <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">{total} soru</p>
        </div>
      </div>

      <DistributionChart data={chartData} total={total} variant={chartVariant} />

      <div className="overflow-hidden rounded-[24px] border border-[var(--border)]">
        <table className="w-full text-left text-sm">
          <thead className="bg-[var(--surface)] text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
            <tr>
              <th className="px-4 py-3 font-semibold">Başlık</th>
              <th className="px-4 py-3 font-semibold">Soru</th>
              <th className="px-4 py-3 font-semibold">Oran</th>
              {items.some((item) => typeof item.platformCount === "number") ? (
                <th className="px-4 py-3 font-semibold">Platformda</th>
              ) : null}
            </tr>
          </thead>
          <tbody>
            {items.length ? (
              items.map((item) => (
                <tr key={item.id} className="border-t border-[var(--border)]">
                  <td className="px-4 py-3 font-medium text-[var(--foreground)]">{item.label}</td>
                  <td className="px-4 py-3 text-[var(--foreground)]">{item.questionCount}</td>
                  <td className="px-4 py-3 text-[var(--muted)]">%{item.percentage}</td>
                  {items.some((entry) => typeof entry.platformCount === "number") ? (
                    <td className="px-4 py-3 text-[var(--muted)]">{item.platformCount ?? 0}</td>
                  ) : null}
                </tr>
              ))
            ) : (
              <tr className="border-t border-[var(--border)]">
                <td colSpan={4} className="px-4 py-6 text-[var(--muted)]">
                  Henüz kayıt yok.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
