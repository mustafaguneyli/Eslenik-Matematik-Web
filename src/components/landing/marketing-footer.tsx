import Link from "next/link";

const footerGroups = [
  {
    title: "Çalışma",
    links: [
      { href: "/question-bank", label: "Soru bankası" },
      { href: "/pdfs", label: "PDF kütüphanesi" },
      { href: "/daily-question", label: "Günün sorusu" },
      { href: "/flashcards", label: "Formül kartları" },
    ],
  },
  {
    title: "İlerleme",
    links: [
      { href: "/progress", label: "Net takibi" },
      { href: "/net-calculator", label: "Net hesaplayıcı" },
      { href: "/mock-exams", label: "Deneme takibi" },
      { href: "/leaderboard", label: "Liderlik" },
    ],
  },
  {
    title: "Kişisel",
    links: [
      { href: "/favorites", label: "Favoriler" },
      { href: "/wrong-questions", label: "Yanlış sorular" },
      { href: "/profile", label: "Profil" },
      { href: "/dashboard", label: "Ana sayfa" },
    ],
  },
];

export function MarketingFooter() {
  return (
    <footer className="border-t border-[var(--border)] bg-white/80 backdrop-blur-xl">
      <div className="mx-auto grid w-full grid-cols-2 gap-8 px-6 py-12 sm:gap-10 sm:px-10 md:grid-cols-4 md:py-16 lg:px-14 xl:px-20">
        <div className="col-span-2 space-y-4 md:col-span-1">
          <p className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight">MathFlow</p>
          <p className="max-w-xs text-sm leading-7 text-[var(--muted)]">
            LGS, TYT ve AYT için girişsiz matematik çalışma alanı. Siteye gir, sınavını seç, çözmeye başla.
          </p>
        </div>
        {footerGroups.map((group) => (
          <div key={group.title} className="space-y-4">
            <p className="text-sm font-semibold text-[var(--foreground)]">{group.title}</p>
            <div className="flex flex-col gap-3">
              {group.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-[var(--muted)] transition hover:text-[var(--foreground)]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-[var(--border)]">
        <div className="mx-auto flex w-full flex-col gap-2 px-6 py-5 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-14 xl:px-20">
          <p>MathFlow · Odaklı matematik çalışması</p>
          <Link href="/yonetim-giris" className="hover:text-[var(--foreground)]">
            Yönetim
          </Link>
        </div>
      </div>
    </footer>
  );
}
