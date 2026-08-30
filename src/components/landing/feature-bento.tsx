import Link from "next/link";
import {
  Bookmark,
  Calculator,
  FileText,
  Flame,
  Layers3,
  PlayCircle,
  Target,
  Trophy,
} from "lucide-react";

const features = [
  {
    href: "/question-bank",
    title: "Soru bankası",
    description: "Konu, zorluk ve sınava göre süz. Kart modunda çöz, cevabı anında gör.",
    icon: Target,
    span: "sm:col-span-2",
  },
  {
    href: "/pdfs",
    title: "PDF kütüphanesi",
    description: "Setleri dahili görüntüleyicide aç. İndirmeden, sayfa sayfa çalış.",
    icon: FileText,
  },
  {
    href: "/daily-question",
    title: "Günün sorusu",
    description: "Her gün tek bir soru. Serini koru, ritmini kaybetme.",
    icon: Flame,
  },
  {
    href: "/flashcards",
    title: "Formül kartları",
    description: "Kısa tekrar için çevirmeli kartlar. Ezber değil, hızlı hatırlama.",
    icon: Layers3,
  },
  {
    href: "/net-calculator",
    title: "Net ve deneme",
    description: "Netini hesapla, denemeyi kaydet, grafikte haftalık değişimi gör.",
    icon: Calculator,
  },
  {
    href: "/wrong-questions",
    title: "Yanlışlar ve favoriler",
    description: "Kaçırdığın sorular, sonra çözeceklerin ve favorilerin tek yerde.",
    icon: Bookmark,
  },
  {
    href: "/leaderboard",
    title: "Liderlik ve rozetler",
    description: "Rumuzunla görün. Motivasyon var, baskı yok.",
    icon: Trophy,
  },
  {
    href: "/question-bank",
    title: "Video çözüm",
    description: "Takıldığın yerde YouTube anlatıma geç. Aynı akışta kal.",
    icon: PlayCircle,
  },
];

export function FeatureBento() {
  return (
    <div className="overflow-hidden rounded-[24px] border border-[var(--border)] bg-[rgba(9,9,11,0.04)] shadow-[var(--shadow-soft)]">
      <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <Link
              key={feature.title}
              href={feature.href}
              className={`group bg-white p-8 transition hover:bg-zinc-50 ${feature.span ?? ""}`}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-100 text-zinc-800 transition group-hover:bg-zinc-900 group-hover:text-white">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-6 font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight">
                {feature.title}
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-7 text-[var(--muted)]">{feature.description}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
