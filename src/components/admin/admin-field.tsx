import type { ReactNode } from "react";

export function AdminField({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return (
    <label className="block space-y-2 text-sm font-medium text-[var(--foreground)]">
      <span>{label}</span>
      {children}
      {hint ? <span className="block text-xs font-normal text-[var(--muted)]">{hint}</span> : null}
    </label>
  );
}
