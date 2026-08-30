import Image from "next/image";
import type { CSSProperties } from "react";

import { ESLENIK_LOGO, type BookletItem } from "@/components/landing/booklet/booklet-data";

function GuestIllustration() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <Image
        src={ESLENIK_LOGO}
        alt="Eşlenik Matematik"
        width={360}
        height={360}
        className="h-[min(68vw,360px)] w-[min(68vw,360px)] object-contain sm:h-[360px] sm:w-[360px]"
        priority
      />
    </div>
  );
}

function PdfIllustration({ ink }: { ink: string }) {
  return (
    <svg viewBox="0 0 320 220" className="h-full w-full" aria-hidden>
      <rect x="72" y="32" width="176" height="156" rx="6" fill="none" stroke={ink} strokeWidth="2.2" />
      <path d="M72 32 H208 V68 H176 V32" fill="none" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
      <rect x="96" y="88" width="128" height="12" rx="2" fill={ink} opacity="0.15" />
      <rect x="96" y="110" width="104" height="8" rx="2" fill={ink} opacity="0.12" />
      <rect x="96" y="128" width="112" height="8" rx="2" fill={ink} opacity="0.12" />
      <rect x="96" y="146" width="88" height="8" rx="2" fill={ink} opacity="0.12" />
      <rect x="98" y="46" width="52" height="22" rx="4" fill={ink} opacity="0.88" />
      <text x="124" y="62" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700" fontFamily="Arial,sans-serif">
        PDF
      </text>
    </svg>
  );
}

function DailyIllustration({ ink }: { ink: string }) {
  return (
    <svg viewBox="0 0 320 220" className="h-full w-full" aria-hidden>
      <circle cx="160" cy="98" r="64" fill="none" stroke={ink} strokeWidth="2.4" />
      <circle cx="160" cy="98" r="48" fill={ink} opacity="0.06" />
      <text
        x="160"
        y="118"
        textAnchor="middle"
        fill={ink}
        fontSize="88"
        fontWeight="600"
        fontFamily="Georgia,serif"
      >
        ?
      </text>
      <path d="M88 178 Q160 152 232 178" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" opacity="0.45" />
    </svg>
  );
}

function ProgressIllustration({ ink }: { ink: string }) {
  return (
    <svg viewBox="0 0 320 220" className="h-full w-full" aria-hidden>
      <polyline
        points="48,160 96,120 144,132 192,72 248,88"
        fill="none"
        stroke={ink}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="48" cy="160" r="5" fill={ink} />
      <circle cx="96" cy="120" r="5" fill={ink} />
      <circle cx="144" cy="132" r="5" fill={ink} />
      <circle cx="192" cy="72" r="5" fill={ink} />
      <circle cx="248" cy="88" r="5" fill={ink} />
    </svg>
  );
}

function CoachingIllustration({ ink }: { ink: string }) {
  return (
    <svg viewBox="0 0 320 220" className="h-full w-full" aria-hidden>
      <circle cx="108" cy="86" r="30" fill="none" stroke={ink} strokeWidth="2.2" />
      <circle cx="212" cy="86" r="30" fill="none" stroke={ink} strokeWidth="2.2" />
      <path d="M108 116 v28" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M212 116 v28" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M138 86 h44"
        fill="none"
        stroke={ink}
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="5 5"
        opacity="0.55"
      />
      <rect x="142" y="148" width="36" height="24" rx="6" fill="none" stroke={ink} strokeWidth="2" />
      <path d="M142 160 h36" stroke={ink} strokeWidth="1.6" opacity="0.35" />
      <path d="M150 168 h20" stroke={ink} strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
      <circle cx="178" cy="154" r="3" fill={ink} opacity="0.7" />
    </svg>
  );
}

const ILLUSTRATIONS = {
  guest: GuestIllustration,
  pdf: PdfIllustration,
  daily: DailyIllustration,
  progress: ProgressIllustration,
  coaching: CoachingIllustration,
} as const;

function CardIllustration({ type, ink }: { type: BookletItem["illustration"]; ink: string }) {
  if (type === "guest") return <GuestIllustration />;
  const Illustration = ILLUSTRATIONS[type];
  return <Illustration ink={ink} />;
}

type BookletCardProps = {
  item: BookletItem;
  total: number;
  isActive: boolean;
};

export function BookletCard({ item, total, isActive }: BookletCardProps) {
  return (
    <article
      className="booklet-card relative flex h-[min(84vw,580px)] w-[min(92vw,440px)] shrink-0 overflow-hidden rounded-sm border border-zinc-300/80 bg-[var(--booklet-paper)] shadow-[0_22px_50px_rgba(24,24,27,0.14)] sm:h-[520px] sm:w-[420px] lg:h-[560px] lg:w-[460px]"
      style={{ "--booklet-paper": item.paper } as CSSProperties}
    >
      <div
        className="relative flex w-12 shrink-0 flex-col items-center justify-between border-r border-zinc-900/10 py-5 sm:w-14"
        style={{ background: `linear-gradient(180deg, ${item.ink}ee, ${item.ink})` }}
      >
        <span className="text-[9px] font-semibold tracking-[0.22em] text-white/90 [writing-mode:vertical-rl] rotate-180 sm:text-[10px]">
          {item.spineLabel}
        </span>
        <span className="text-[8px] font-medium tracking-widest text-white/70 [writing-mode:vertical-rl] rotate-180 sm:text-[9px]">
          Eşlenik
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col px-4 pb-4 pt-4 sm:px-6 sm:pb-5 sm:pt-5">
        <header>
          <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-zinc-500 sm:text-[11px]">{item.subtitle}</p>
          <h2
            className="mt-1.5 font-sans text-xl font-semibold uppercase tracking-[0.1em] sm:text-2xl"
            style={{ color: item.ink }}
          >
            {item.title}
          </h2>
        </header>

        <div className="relative mt-3 flex flex-1 items-center justify-center border-y border-dashed border-zinc-300/70 py-3 sm:mt-4 sm:py-4">
          <div
            className={`flex h-full w-full items-center justify-center opacity-95 ${
              item.illustration === "guest" ? "max-w-[380px]" : "max-w-[320px]"
            }`}
          >
            <CardIllustration type={item.illustration} ink={item.ink} />
          </div>
        </div>

        <footer className="mt-3 flex items-end justify-between sm:mt-4">
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-zinc-500 sm:text-[11px]">
            {String(item.index).padStart(4, "0")} OF {String(total).padStart(2, "0")}
          </p>
          {isActive ? (
            <span className="rounded-full border border-zinc-300 bg-white/80 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-zinc-600">
              Aktif
            </span>
          ) : null}
        </footer>
      </div>
    </article>
  );
}
