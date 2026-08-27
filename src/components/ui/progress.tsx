export function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/75">
      <div
        className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[#4f8df5] transition-all"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
