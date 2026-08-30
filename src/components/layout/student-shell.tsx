import Link from "next/link";
import {
  ArrowRight,
  BookOpenText,
  BrainCircuit,
  Flame,
  GraduationCap,
  Search,
  Sparkles,
  Target,
  UserRound,
  Zap,
} from "lucide-react";

import { Logo } from "@/components/common/logo";
import { StudentMobileNav } from "@/components/layout/student-mobile-nav";
import { StudentNav } from "@/components/layout/student-nav";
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
      label: "Seçili sınav",
      value: user.profile?.examType ?? "TYT",
      icon: GraduationCap,
    },
    {
      label: user.isGuest ? "Erişim" : "Günlük hedef",
      value: user.isGuest ? "Girişsiz" : `${user.profile?.targetDailyQuestions ?? 30} soru`,
      icon: Zap,
    },
    {
      label: user.isGuest ? "Durum" : "Seri",
      value: user.isGuest ? "Misafir" : `${user.profile?.streakCurrent ?? 0} gün`,
      icon: UserRound,
    },
  ];

  const quickLinks = [
    {
      href: "/question-bank",
      label: "Soru bankası",
      description: "Konu ve zorluk ile teste ulaş.",
      icon: Target,
      tone: "from-blue-500/15 to-blue-500/5 text-blue-700",
    },
    {
      href: "/pdfs",
      label: "PDF kütüphanesi",
      description: "Seti aç ve çözüme geç.",
      icon: BookOpenText,
      tone: "from-violet-500/15 to-violet-500/5 text-violet-700",
    },
    {
      href: "/daily-question",
      label: "Günün sorusu",
      description: "Kısa bir turla ritmi koru.",
      icon: BrainCircuit,
      tone: "from-amber-500/15 to-amber-500/5 text-amber-800",
    },
  ];

  return (
    <div className="min-h-screen w-full pb-28">
      <header className="glass-header sticky top-0 z-30">
        <div className="shell-container flex items-center gap-3 py-3 sm:gap-4 sm:py-3.5">
          <Logo />

          <StudentNav />

          <div className="ml-auto hidden min-w-0 items-center gap-2 md:flex lg:gap-3">
            <form
              action="/question-bank"
              className="flex h-10 min-w-0 items-center gap-2 rounded-full border border-[var(--border)] bg-white/90 px-4 text-sm text-[var(--muted)] shadow-[0_1px_2px_rgba(9,9,11,0.03)] ring-1 ring-white/70 lg:min-w-[240px] xl:min-w-[280px]"
            >
              <Search className="h-4 w-4 shrink-0" />
              <input
                name="q"
                placeholder="Konu, PDF veya sınav ara"
                aria-label="İçerik ara"
                className="min-w-0 flex-1 bg-transparent text-[var(--foreground)] outline-none placeholder:text-zinc-400"
              />
            </form>

            <div className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-r from-amber-50 to-orange-50 px-3 py-1.5 text-sm font-medium text-amber-900 ring-1 ring-amber-100/80">
              <Flame className="h-4 w-4 text-amber-600" />
              {user.isGuest ? "Misafir" : `${user.profile?.streakCurrent ?? 0} gün`}
            </div>

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-zinc-100 to-zinc-200 text-sm font-semibold text-zinc-700 ring-2 ring-white">
              {getInitials(username)}
            </div>
          </div>
        </div>
      </header>

      <main className="shell-container flex w-full flex-col gap-8 py-8 sm:gap-10 sm:py-10 lg:py-14">
        <header className="hero-panel grid w-full gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(280px,34%)] lg:items-start xl:gap-10 2xl:grid-cols-[minmax(0,1.15fr)_minmax(320px,28%)]">
          <div className="relative z-[1] min-w-0 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/70 px-3 py-1.5 text-xs font-medium text-[var(--muted)] backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
              {variant === "focused" ? "Odaklı çalışma modu" : "Kişisel çalışma alanın"}
            </div>

            <div className="space-y-4">
              <h1 className="max-w-5xl font-[family-name:var(--font-display)] text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl md:text-[2.75rem] 2xl:max-w-none">
                <span className="accent-gradient-text">{title}</span>
              </h1>
              {description ? (
                <p className="max-w-3xl text-base leading-8 text-[var(--muted)] md:text-lg 2xl:max-w-4xl">{description}</p>
              ) : null}
              <p className="text-sm text-[var(--muted)]">
                {user.isGuest ? "Giriş yapmadan çalışmaya devam edebilirsin." : `Merhaba, ${username}`}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/question-bank"
                className="inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-r from-zinc-900 to-zinc-800 px-6 text-sm font-medium text-white shadow-[0_10px_24px_rgba(9,9,11,0.18)] transition hover:brightness-110"
              >
                Sorulara geç <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
              <Link
                href="/pdfs"
                className="inline-flex h-11 items-center justify-center rounded-full border border-[var(--border)] bg-white/85 px-6 text-sm font-medium shadow-sm backdrop-blur-sm transition hover:bg-white"
              >
                PDF kütüphanesi
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {heroStats.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="rounded-[20px] border border-white/70 bg-white/75 px-4 py-4 shadow-sm backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs font-medium text-[var(--muted)]">{item.label}</p>
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>
                    <p className="mt-3 font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight">
                      {item.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {actions ? (
            <aside className="relative z-[1] min-w-0">{actions}</aside>
          ) : (
            <aside className="relative z-[1] min-w-0 space-y-3 rounded-[24px] border border-white/70 bg-white/78 p-5 shadow-[var(--shadow-soft)] backdrop-blur-md sm:p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Hızlı geçiş</p>
              {quickLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex items-start gap-3 rounded-[20px] border border-transparent px-2 py-3 transition hover:border-[var(--border)] hover:bg-white/80"
                  >
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${item.tone} ring-1 ring-black/[0.04] transition group-hover:scale-105`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block text-sm font-semibold">{item.label}</span>
                      <span className="mt-1 block text-sm leading-6 text-[var(--muted)]">{item.description}</span>
                    </span>
                  </Link>
                );
              })}
            </aside>
          )}
        </header>

        <div className="w-full min-w-0">{children}</div>
      </main>

      <StudentMobileNav />
    </div>
  );
}
