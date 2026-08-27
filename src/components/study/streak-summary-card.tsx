import { Flame, Goal, Timer } from "lucide-react";

import { Card } from "@/components/ui/card";

function isSameDay(left: Date, right: Date) {
  return left.getFullYear() === right.getFullYear() && left.getMonth() === right.getMonth() && left.getDate() === right.getDate();
}

export function StreakSummaryCard({
  currentStreak,
  bestStreak,
  totalStudyDays,
  totalStudyMinutes,
  targetDailyQuestions,
  recentDates = [],
}: {
  currentStreak: number;
  bestStreak: number;
  totalStudyDays: number;
  totalStudyMinutes: number;
  targetDailyQuestions: number;
  recentDates?: Date[];
}) {
  const today = new Date();
  const formatter = new Intl.DateTimeFormat("tr-TR", { weekday: "short" });
  const recentWeek = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (6 - index));
    return {
      label: formatter.format(date),
      active: recentDates.some((item) => isSameDay(item, date)),
    };
  });

  return (
    <Card className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--warning)]">Günlük Seri</p>
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">Çalışma ritmini koru</h2>
          <p className="text-sm leading-7 text-[var(--muted)]">
            Serin bozulmadan kısa ama düzenli çalışma alışkanlığını sürdür.
          </p>
        </div>
        <div className="rounded-3xl bg-[#fff3e8] px-5 py-4 text-right text-[#b45309]">
          <p className="text-xs font-semibold uppercase tracking-[0.18em]">Mevcut Seri</p>
          <p className="mt-2 flex items-center justify-end gap-2 text-3xl font-bold">
            <Flame className="h-5 w-5" />
            {currentStreak} gün
          </p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">En Uzun Seri</p>
          <p className="mt-3 text-2xl font-bold text-[var(--foreground)]">{bestStreak} gün</p>
        </div>
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Toplam Çalışma Günü</p>
          <p className="mt-3 text-2xl font-bold text-[var(--foreground)]">{totalStudyDays}</p>
        </div>
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Günlük Hedef</p>
          <p className="mt-3 text-2xl font-bold text-[var(--foreground)]">{targetDailyQuestions} soru</p>
        </div>
      </div>

      <div className="rounded-3xl border border-[var(--border)] bg-white p-4">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="font-semibold text-[var(--foreground)]">Son 7 gün görünümü</p>
          <p className="flex items-center gap-2 text-sm text-[var(--muted)]">
            <Timer className="h-4 w-4 text-[var(--primary)]" />
            {Math.round(totalStudyMinutes / 60)} saat toplam çalışma
          </p>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {recentWeek.map((day) => (
            <div
              key={day.label}
              className={`rounded-2xl px-3 py-4 text-center text-sm font-semibold ${
                day.active ? "bg-[var(--primary)] text-white shadow-[0_10px_24px_rgba(37,99,235,0.18)]" : "bg-[var(--surface)] text-[var(--muted)]"
              }`}
            >
              {day.label}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3 rounded-3xl bg-[var(--surface)] px-4 py-4 text-sm text-[var(--muted)]">
        <Goal className="h-4 w-4 text-[var(--accent)]" />
        Hedefini küçük tutup her gün sürdürmek, uzun aralıklı yoğun çalışmadan daha kalıcı sonuç verir.
      </div>
    </Card>
  );
}
