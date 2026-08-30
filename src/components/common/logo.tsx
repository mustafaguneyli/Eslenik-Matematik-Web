import Image from "next/image";
import Link from "next/link";

import { ESLENIK_LOGO } from "@/components/landing/booklet/booklet-data";

export function Logo({ admin = false, tone = "dark" }: { admin?: boolean; tone?: "dark" | "light" }) {
  const light = tone === "light";

  return (
    <Link href={admin ? "/yonetim" : "/"} className="inline-flex items-center gap-3">
      {admin ? (
        <span
          className={
            light
              ? "flex h-9 w-9 items-center justify-center rounded-xl bg-white text-base font-semibold text-zinc-950"
              : "flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--primary)] text-base font-semibold text-white shadow-[0_8px_20px_rgba(9,9,11,0.12)]"
          }
        >
          π
        </span>
      ) : (
        <Image
          src={ESLENIK_LOGO}
          alt="Eşlenik Matematik"
          width={40}
          height={40}
          className="h-10 w-10 rounded-full object-cover shadow-sm"
          priority
        />
      )}
      <div>
        <p
          className={
            light
              ? "font-sans text-[15px] font-semibold tracking-tight text-white"
              : "font-sans text-[15px] font-semibold tracking-tight text-[var(--foreground)]"
          }
        >
          {admin ? "MathFlow Admin" : "Eşlenik Matematik"}
        </p>
        <p className={light ? "hidden text-[11px] text-white/55 sm:block" : "hidden text-[11px] text-[var(--muted)] sm:block"}>
          {admin ? "İçerik ve analitik" : "LGS · TYT · AYT"}
        </p>
      </div>
    </Link>
  );
}
