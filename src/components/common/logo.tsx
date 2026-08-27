import Link from "next/link";

export function Logo({ admin = false }: { admin?: boolean }) {
  return (
    <Link href={admin ? "/yonetim" : "/"} className="inline-flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--primary)] text-lg font-bold text-white shadow-[0_14px_28px_rgba(31,103,255,0.28)]">
        π
      </span>
      <div>
        <p className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--foreground)]">
          {admin ? "MathFlow Admin" : "MathFlow"}
        </p>
        <p className="text-xs text-[var(--muted)]">
          {admin ? "İçerik ve Analitik Paneli" : "Matematik Çalışma Platformu"}
        </p>
      </div>
    </Link>
  );
}
