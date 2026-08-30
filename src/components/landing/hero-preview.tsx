export function HeroPreview() {
  return (
    <div className="relative">
      <div className="absolute -inset-6 rounded-[28px] bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.12),transparent_58%)]" />
      <div className="relative overflow-hidden rounded-[24px] border border-[var(--border)] bg-white shadow-[var(--shadow)]">
        <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-200" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-200" />
            <span className="h-2.5 w-2.5 rounded-full bg-zinc-200" />
          </div>
          <div className="flex-1 rounded-lg bg-zinc-50 px-3 py-1.5 text-center text-xs text-[var(--muted)]">
            mathflow.app / soru-modu
          </div>
        </div>

        <div className="grid gap-5 p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--muted)]">TYT · Problemler</p>
              <p className="mt-2 text-lg font-semibold tracking-tight">Soru 12 / 20</p>
            </div>
            <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600">01:24</span>
          </div>

          <div className="rounded-2xl bg-zinc-50 p-5">
            <p className="text-[15px] leading-8 text-zinc-700">
              Bir işi Ali 12 günde, Veli 18 günde bitiriyor. İkisi birlikte çalışırsa iş kaç günde biter?
            </p>
          </div>

          <div className="grid gap-2">
            {[
              { key: "A", text: "6 gün", active: false },
              { key: "B", text: "7,2 gün", active: true },
              { key: "C", text: "8 gün", active: false },
              { key: "D", text: "9 gün", active: false },
            ].map((option) => (
              <div
                key={option.key}
                className={
                  option.active
                    ? "flex items-center gap-3 rounded-xl border border-[rgba(37,99,235,0.2)] bg-[var(--accent-soft)] px-4 py-3"
                    : "flex items-center gap-3 rounded-xl border border-[var(--border)] bg-white px-4 py-3"
                }
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-sm font-semibold shadow-[0_1px_2px_rgba(9,9,11,0.04)]">
                  {option.key}
                </span>
                <span className="text-sm font-medium">{option.text}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-xl bg-zinc-950 px-4 py-3 text-white">
            <p className="text-sm font-medium">Cevabı kontrol et</p>
            <p className="text-xs text-white/60">Video çözüm hazır</p>
          </div>
        </div>
      </div>
    </div>
  );
}
