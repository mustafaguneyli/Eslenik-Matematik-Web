import Link from "next/link";
import { ArrowRight, BookOpenText, BrainCircuit, Flame, Search, Sparkles, Target } from "lucide-react";

import { Logo } from "@/components/common/logo";
import { Card } from "@/components/ui/card";
import { mobileNavigation, studentNavigation } from "@/lib/constants";
import type { UserWithProfile } from "@/lib/types";
import { getInitials } from "@/lib/utils";

export function StudentShell({
  user,
  title,
  description,
  children,
  actions,
  variant = "default",
}: {
  user: UserWithProfile;
  title: string;
  description?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
  variant?: "default" | "focused";
}) {
  const username = user.isGuest
    ? "Misafir Öğrenci"
    : user.profile?.displayName || user.profile?.username || "Öğrenci";

  const heroStats = [
    {
      label: "Seçili Sınav",
      value: user.profile?.examType ?? "TYT",
    },
    {
      label: user.isGuest ? "Erişim" : "Günlük Hedef",
      value: user.isGuest ? "Girişsiz kullanım" : `${user.profile?.targetDailyQuestions ?? 30} soru`,
    },
    {
      label: user.isGuest ? "Durum" : "Seri",
      value: user.isGuest ? "Misafir Modu" : `${user.profile?.streakCurrent ?? 0} gün`,
    },
  ];

  const quickLinks = [
    {
      href: "/question-bank",
      label: "Soru Bankası",
      description: "Konu ve zorluk filtreleriyle doğru teste ulaş.",
      icon: Target,
    },
    {
      href: "/pdfs",
      label: "PDF Kütüphanesi",
      description: "Setleri aç, görüntüle ve çözüm videosuna geç.",
      icon: BookOpenText,
    },
    {
      href: "/daily-question",
      label: "Günün Sorusu",
      description: "Kısa bir turla ritmini koru.",
      icon: BrainCircuit,
    },
  ];

  return (
    <div className="min-h-screen pb-24">
      <header className="sticky top-0 z-30 border-b border-white/70 bg-white/88 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4 lg:px-8">
          <Logo />

          <nav className="hidden flex-1 items-center gap-1 lg:flex">
            {studentNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-[var(--foreground)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <form
              action="/question-bank"
              className="flex h-11 items-center gap-2 rounded-full border border-[var(--border)] bg-white px-4 text-sm text-[var(--muted)]"
            >
              <Search className="h-4 w-4" />
              <input
                name="q"
                placeholder="Konu, PDF veya sınav ara"
                aria-label="İçerik ara"
                className="w-44 bg-transparent text-[var(--foreground)] outline-none placeholder:text-slate-400"
              />
            </form>

            <div className="inline-flex items-center gap-2 rounded-full bg-[#fff2cf] px-4 py-2 text-sm font-semibold text-[#7a5c00]">
              <Flame className="h-4 w-4" />
              {user.isGuest ? "Misafir Modu" : `${user.profile?.streakCurrent ?? 0} Gün`}
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--primary-soft)] font-semibold text-[var(--primary)]">
              {getInitials(username)}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-8 lg:px-8">
        {variant === "focused" ? (
          <Card className="space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--primary)]">
                  <Sparkles className="h-4 w-4" />
                  Odaklı Çalışma Alanı
                </div>
                <div>
                  <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--foreground)] md:text-4xl">
                    {title}
                  </h1>
                  {description ? <p className="mt-2 max-w-3xl text-sm leading-7 text-[var(--muted)]">{description}</p> : null}
                </div>
              </div>

              <div className="flex flex-wrap gap-3">{actions}</div>
            </div>
          </Card>
        ) : (
          <Card className="relative overflow-hidden border-0 bg-[#12316f] p-0 text-white">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(18,49,111,0.98)_0%,rgba(37,99,235,0.95)_58%,rgba(15,159,143,0.9)_100%)]" />
            <div className="absolute -left-16 top-6 h-44 w-44 rounded-full bg-white/12 blur-3xl" />
            <div className="absolute right-12 top-10 h-32 w-32 rounded-full bg-cyan-200/18 blur-3xl" />
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-[linear-gradient(180deg,transparent_0%,rgba(7,19,48,0.16)_100%)]" />

            <div className="relative grid gap-8 p-6 md:p-8 lg:grid-cols-[minmax(0,1.08fr)_360px] lg:items-stretch">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/10 px-4 py-2 text-sm font-semibold text-white/92">
                  <Sparkles className="h-4 w-4" />
                  Öğrenme Merkezi
                </div>

                <div className="space-y-4">
                  <h1 className="max-w-3xl font-[family-name:var(--font-display)] text-3xl font-bold leading-tight text-white md:text-5xl">
                    {title}
                  </h1>
                  {description ? <p className="max-w-2xl text-sm leading-7 text-white/82 md:text-base">{description}</p> : null}
                  <p className="text-sm font-medium text-white/78">
                    {user.isGuest ? "Giriş yapmadan çalışmaya devam edebilirsin." : `Merhaba, ${username}`}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/question-bank"
                    className="inline-flex items-center justify-center rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-[#12316f] shadow-[0_16px_38px_rgba(11,20,48,0.2)] transition hover:-translate-y-0.5"
                  >
                    Sorulara Geç <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                  <Link
                    href="/pdfs"
                    className="inline-flex items-center justify-center rounded-2xl border border-white/18 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/16"
                  >
                    PDF Kütüphanesi
                  </Link>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {heroStats.map((item) => (
                    <div key={item.label} className="rounded-[24px] border border-white/14 bg-white/10 p-4 backdrop-blur-sm">
                      <p className="text-xs uppercase tracking-[0.18em] text-white/62">{item.label}</p>
                      <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-[28px] border border-white/16 bg-slate-950/18 p-5 backdrop-blur-sm">
                  {actions ? (
                    actions
                  ) : (
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.22em] text-white/58">Sonraki Adım</p>
                        <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                          Bugün bir konu seçip ritmi başlat.
                        </h2>
                        <p className="mt-2 text-sm leading-7 text-white/76">
                          Önce konuya gir, ardından PDF veya soru moduna geç. Akış kısa ve net kalsın diye hızlı
                          bağlantıları burada topladık.
                        </p>
                      </div>
                      <Link
                        href="/question-bank"
                        className="inline-flex items-center rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-[#12316f] transition hover:-translate-y-0.5"
                      >
                        Konu Seçerek Başla
                      </Link>
                    </div>
                  )}
                </div>

                <div className="rounded-[28px] border border-white/16 bg-white/10 p-5 backdrop-blur-sm">
                  <p className="text-xs uppercase tracking-[0.22em] text-white/58">Hızlı Geçişler</p>
                  <div className="mt-4 grid gap-3">
                    {quickLinks.map((item) => {
                      const Icon = item.icon;

                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="group rounded-[22px] border border-white/12 bg-white/8 p-4 transition hover:bg-white/16"
                        >
                          <div className="flex items-start gap-4">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/14 text-white">
                              <Icon className="h-5 w-5" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-semibold text-white">{item.label}</p>
                              <p className="mt-1 text-sm leading-6 text-white/72">{item.description}</p>
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )}

        {children}
      </main>

      <nav className="fixed inset-x-4 bottom-4 z-30 rounded-[28px] border border-white/70 bg-white/92 p-2 shadow-[0_24px_48px_rgba(15,32,69,0.18)] backdrop-blur-xl lg:hidden">
        <div className="grid grid-cols-5 gap-1">
          {mobileNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-2xl px-2 py-3 text-center text-[11px] font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
