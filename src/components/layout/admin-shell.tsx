"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  BookOpen,
  Boxes,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  FileText,
  Flame,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  PlayCircle,
  Settings,
  Sparkles,
  Tags,
  Trophy,
  Users,
  X,
} from "lucide-react";

import { Logo } from "@/components/common/logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { logoutAction } from "@/lib/actions/auth";
import { adminNavigation } from "@/lib/constants";
import type { UserWithProfile } from "@/lib/types";
import { cn } from "@/lib/utils";

function getAdminIcon(href: string) {
  if (href === "/yonetim") return LayoutDashboard;
  if (href.includes("/pdfs")) return FileText;
  if (href.includes("/questions")) return CircleHelp;
  if (href.includes("/videos")) return PlayCircle;
  if (href.includes("/categories")) return Tags;
  if (href.includes("/outcomes")) return Sparkles;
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
}: {
  user: UserWithProfile;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f3f5fa]">
      {mobileOpen ? <button type="button" className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden" onClick={() => setMobileOpen(false)} /> : null}

      <div className="mx-auto flex min-h-screen max-w-[1720px]">
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-40 flex flex-col border-r border-[var(--border)] bg-[#0f172a] text-white transition-transform duration-200 lg:static lg:translate-x-0",
            collapsed ? "lg:w-[96px]" : "lg:w-[290px]",
            mobileOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className={cn("flex items-center gap-3 border-b border-white/8 px-4 py-5", collapsed ? "lg:justify-center" : "justify-between")}>
            <div className={cn("overflow-hidden", collapsed ? "lg:hidden" : "block")}>
              <Logo admin />
            </div>
            {collapsed ? (
              <div className="hidden lg:flex">
                <Logo admin />
              </div>
            ) : null}
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white/8 text-white transition hover:bg-white/12 lg:hidden"
              onClick={() => setMobileOpen(false)}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center justify-between px-4 py-4">
            <p className={cn("text-xs font-semibold uppercase tracking-[0.22em] text-white/55", collapsed ? "lg:hidden" : "block")}>Yönetim Menüsü</p>
            <button
              type="button"
              className="hidden h-10 w-10 items-center justify-center rounded-2xl bg-white/8 text-white transition hover:bg-white/12 lg:inline-flex"
              onClick={() => setCollapsed((value) => !value)}
            >
              {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </button>
          </div>

          <nav className="flex-1 space-y-1 px-3 pb-4">
            {adminNavigation.map((item) => {
              const Icon = getAdminIcon(item.href);
              const active = item.href === "/yonetim" ? pathname === item.href : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-medium transition",
                    active ? "bg-white text-[#0f172a] shadow-[0_12px_28px_rgba(15,23,42,0.2)]" : "text-white/72 hover:bg-white/8 hover:text-white",
                    collapsed ? "lg:justify-center" : "",
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className={collapsed ? "lg:hidden" : "block"}>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="border-t border-white/8 p-4">
            <Card className="border-white/10 bg-white/6 text-white shadow-none">
              <p className={cn("text-xs font-semibold uppercase tracking-[0.18em] text-white/56", collapsed ? "lg:hidden" : "block")}>Yönetici</p>
              <p className={cn("mt-3 font-semibold", collapsed ? "lg:hidden" : "block")}>{user.profile?.displayName ?? user.email}</p>
              <p className={cn("text-sm text-white/68", collapsed ? "lg:hidden" : "block")}>{user.email}</p>
              <form action={logoutAction} className="mt-4">
                <Button type="submit" variant="ghost" className={cn("w-full border-0 bg-white/10 text-white hover:bg-white/16", collapsed ? "lg:px-0" : "")}>
                  <LogOut className="h-4 w-4 shrink-0" />
                  <span className={collapsed ? "lg:hidden" : "block"}>Çıkış Yap</span>
                </Button>
              </form>
            </Card>
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
          <div className="mb-6 flex items-center justify-between gap-3 lg:hidden">
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border)] bg-white text-[var(--foreground)]"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="text-right">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Yönetim</p>
              <p className="text-sm font-semibold text-[var(--foreground)]">{user.profile?.displayName ?? user.email}</p>
            </div>
          </div>

          <Card className="overflow-hidden bg-gradient-to-r from-[#0f172a] via-[#14264f] to-[#1d4ed8] p-0 text-white">
            <div className="grid-pattern px-6 py-7 md:px-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/58">Yönetim Paneli</p>
                  <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold md:text-4xl">{title}</h1>
                  {description ? <p className="max-w-3xl text-sm leading-7 text-white/78">{description}</p> : null}
                </div>
                <div className="rounded-[28px] border border-white/10 bg-white/8 px-4 py-3 text-right">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/58">Oturum</p>
                  <p className="mt-2 text-lg font-semibold">{user.profile?.displayName ?? "Yönetici"}</p>
                </div>
              </div>
            </div>
          </Card>

          <div className="mt-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
