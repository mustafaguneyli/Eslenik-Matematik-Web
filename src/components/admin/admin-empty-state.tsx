import type { ReactNode } from "react";

export function AdminEmptyState({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="rounded-[20px] border border-dashed border-[var(--border)] bg-[var(--surface)] px-4 py-8 text-center sm:px-6">
      <p className="font-medium text-[var(--foreground)]">{title}</p>
      {description ? <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{description}</p> : null}
      {action ? <div className="mt-4 flex justify-center">{action}</div> : null}
    </div>
  );
}
