import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function AdminSection({
  eyebrow,
  title,
  description,
  actions,
  children,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("space-y-4 sm:space-y-5", className)}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          {eyebrow ? (
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">{eyebrow}</p>
          ) : null}
          <h2 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-[var(--foreground)] sm:text-2xl">
            {title}
          </h2>
          {description ? <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{description}</p> : null}
        </div>
        {actions ? <div className="flex shrink-0 flex-wrap gap-2">{actions}</div> : null}
      </div>
      {children}
    </section>
  );
}
