"use client";

import type { CSSProperties, ReactNode } from "react";
import { useState } from "react";
import Link from "next/link";
import {
  BarChart3,
  BookOpen,
  Boxes,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  ExternalLink,
  FileText,
  Flame,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  PlayCircle,
  Settings,
  SlidersHorizontal,
  Sparkles,
  Tags,
  Trophy,
  Users,
  X,
} from "lucide-react";

import { Logo } from "@/components/common/logo";
import { AdminSidebarNav } from "@/components/layout/admin-sidebar-nav";
import { Button } from "@/components/ui/button";
import { logoutAction } from "@/lib/actions/auth";
import type { UserWithProfile } from "@/lib/types";
import { cn } from "@/lib/utils";

function getAdminIcon(href: string) {
  if (href === "/yonetim") return LayoutDashboard;
  if (href.includes("/pdfs")) return FileText;
  if (href.includes("/questions")) return CircleHelp;
  if (href.includes("/videos")) return PlayCircle;
  if (href.includes("/categories")) return Tags;
  if (href.includes("/outcomes")) return Sparkles;
  if (href.includes("/distribution")) return SlidersHorizontal;
  if (href.includes("/daily-question")) return Flame;
  if (href.includes("/flashcards")) return BookOpen;
  if (href.includes("/users")) return Users;
  if (href.includes("/comments")) return MessageSquare;
  if (href.includes("/badges")) return Trophy;
  if (href.includes("/analytics")) return BarChart3;
  if (href.includes("/settings")) return Settings;
  return Boxes;
}

export function AdminShell({
  user,
  title,
  description,
  children,
  header = "compact",
  actions,
}: {
  user: UserWithProfile;
  title: string;
  description?: string;
  children: ReactNode;
  header?: "dashboard" | "compact";
  actions?: ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen w-full max-w-none overflow-x-hidden bg-[#eef1f7]">
      {mobileOpen ? (
        <button type="button" className="fixed inset-0 z-30 bg-slate-950/45 lg:hidden" onClick={() => setMobileOpen(false)} />
      ) : null}

      <div
        className="grid min-h-screen w-full max-w-none lg:[grid-template-columns:var(--admin-sidebar)_minmax(0,1fr)]"
        style={{ "--admin-sidebar": collapsed ? "92px" : "290px" } as CSSProperties}
      >
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-40 flex w-[min(100vw,290px)] shrink-0 flex-col overflow-hidden border-r border-white/8 bg-[#0f172a] text-white transition-[transform,width] duration-200",
            "lg:static lg:z-auto lg:h-screen lg:w-auto lg:translate-x-0",
            mobileOpen ? "flex translate-x-0" : "hidden translate-x-0 lg:flex",
          )}
        >
          <div className={cn("flex items-center gap-3 border-b border-white/8 px-4 py-4", collapsed ? "lg:justify-center" : "justify-between")}>
            <div className={cn("min-w-0", collapsed ? "lg:hidden" : "block")}>
              <Logo admin tone="light" />
            </div>
            {collapsed ? (
              <div className="hidden lg:block">
                <Logo admin tone="light" />
              </div>
            ) : null}
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/8 text-white transition hover:bg-white/12 lg:hidden"
              onClick={() => setMobileOpen(false)}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className={cn("flex items-center justify-between px-4 py-3", collapsed ? "lg:justify-center" : "")}>
            <p className={cn("text-[11px] font-semibold uppercase tracking-[0.22em] text-white/50", collapsed ? "lg:hidden" : "block")}>
              Yönetim Menüsü
            </p>
            <button
              type="button"
              className="hidden h-9 w-9 items-center justify-center rounded-xl bg-white/8 text-white transition hover:bg-white/12 lg:inline-flex"
              onClick={() => setCollapsed((value) => !value)}
            >
              {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>
          </div>

          <div className="flex min-h-0 flex-1 flex-col">
            <AdminSidebarNav collapsed={collapsed} onNavigate={() => setMobileOpen(false)} getIcon={getAdminIcon} />
          </div>

          <div className="shrink-0 border-t border-white/8 p-3">
            <div className="rounded-2xl border border-white/10 bg-white/6 p-3">
              <p className={cn("text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50", collapsed ? "lg:hidden" : "block")}>
                Yönetici
              </p>
              <p className={cn("mt-2 truncate text-sm font-semibold", collapsed ? "lg:hidden" : "block")}>
                {user.profile?.displayName ?? user.email}
              </p>
              <p className={cn("truncate text-xs text-white/60", collapsed ? "lg:hidden" : "block")}>{user.email}</p>
              <div className={cn("mt-3 grid gap-2", collapsed ? "lg:grid-cols-1" : "")}>
                <Link
                  href="/dashboard"
                  className={cn(
                    "inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/8 px-3 py-2 text-xs font-medium text-white transition hover:bg-white/12",
                    collapsed ? "lg:px-2" : "",
                  )}
                >
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  <span className={collapsed ? "lg:hidden" : "block"}>Öğrenci Arayüzü</span>
                </Link>
                <form action={logoutAction}>
                  <Button
                    type="submit"
                    variant="ghost"
                    className={cn("h-9 w-full border-0 bg-white/10 text-white hover:bg-white/16", collapsed ? "lg:px-0" : "")}
                  >
                    <LogOut className="h-4 w-4 shrink-0" />
                    <span className={collapsed ? "lg:hidden" : "block"}>Çıkış</span>
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </aside>

        <div className="col-span-1 flex min-w-0 w-full flex-col lg:min-h-screen">
          <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-white/95 backdrop-blur-md">
            <div className="flex w-full items-center gap-3 px-3 py-3 sm:px-4 lg:px-5">
              <button
                type="button"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-white text-[var(--foreground)] lg:hidden"
                onClick={() => setMobileOpen(true)}
              >
                <Menu className="h-4 w-4" />
              </button>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Yönetim Paneli</p>
                <h1 className="truncate font-[family-name:var(--font-display)] text-lg font-bold text-[var(--foreground)] sm:text-xl">
                  {title}
                </h1>
              </div>
              {actions && header !== "dashboard" ? <div className="hidden flex-wrap gap-2 md:flex">{actions}</div> : null}
              <div className="hidden shrink-0 text-right sm:block">
                <p className="text-xs text-[var(--muted)]">Oturum</p>
                <p className="truncate text-sm font-semibold text-[var(--foreground)]">{user.profile?.displayName ?? "Yönetici"}</p>
              </div>
            </div>
          </header>

          <main className="w-full min-w-0 flex-1 px-3 py-4 sm:px-4 sm:py-5 lg:px-5 lg:py-6">
            {header === "dashboard" ? (
              <div className="mb-4 w-full overflow-hidden rounded-[20px] bg-[#0f172a] text-white shadow-sm">
                <div className="grid-pattern border border-[#1e3a8a]/40 px-4 py-5 sm:px-5 sm:py-6">
                  <div className="flex w-full flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div className="min-w-0 flex-1 space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/58">Genel Bakış</p>
                      <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold sm:text-3xl">{title}</h2>
                      {description ? <p className="text-sm leading-7 text-white/78 sm:text-base">{description}</p> : null}
                    </div>
                    {actions ? <div className="flex w-full flex-wrap gap-2 lg:w-auto lg:justify-end">{actions}</div> : null}
                  </div>
                </div>
              </div>
            ) : description || actions ? (
              <div className="mb-4 flex w-full flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                {description ? <p className="min-w-0 flex-1 text-sm leading-7 text-[var(--muted)]">{description}</p> : <span />}
                {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
              </div>
            ) : null}

            <div className="w-full min-w-0 space-y-4 sm:space-y-5">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}
