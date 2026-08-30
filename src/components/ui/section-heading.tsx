export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl space-y-4">
        {eyebrow ? (
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-[var(--accent)] to-transparent" />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">{eyebrow}</p>
          </div>
        ) : null}
        <div className="space-y-3">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-semibold tracking-tight text-[var(--foreground)] sm:text-3xl">
            {title}
          </h2>
          {description ? <p className="text-sm leading-7 text-[var(--muted)] sm:text-base sm:leading-8">{description}</p> : null}
        </div>
      </div>
      {action}
    </div>
  );
}
