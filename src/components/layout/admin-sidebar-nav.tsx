"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Search } from "lucide-react";

import { adminNavigation } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function AdminSidebarNav({
  collapsed,
  onNavigate,
  getIcon,
}: {
  collapsed: boolean;
  onNavigate?: () => void;
  getIcon: (href: string) => LucideIcon;
}) {
  const pathname = usePathname();
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("tr");
    if (!normalized) return adminNavigation;
    return adminNavigation.filter((item) => item.label.toLocaleLowerCase("tr").includes(normalized));
  }, [query]);

  return (
    <>
      {!collapsed ? (
        <div className="px-3 pb-3">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/45" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Menüde ara..."
              className="h-10 w-full rounded-xl border border-white/10 bg-white/8 pl-10 pr-3 text-sm text-white outline-none placeholder:text-white/45 focus:border-white/20 focus:bg-white/12"
            />
          </label>
        </div>
      ) : null}

      <nav className="min-h-0 flex-1 space-y-1 overflow-y-auto px-3 pb-4 overscroll-contain scrollbar-thin">
        {items.map((item) => {
          const Icon = getIcon(item.href);
          const active = item.href === "/yonetim" ? pathname === item.href : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              title={collapsed ? item.label : undefined}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition",
                active ? "bg-white text-[#0f172a] shadow-[0_8px_24px_rgba(15,23,42,0.18)]" : "text-white/72 hover:bg-white/8 hover:text-white",
                collapsed ? "lg:justify-center lg:px-2" : "",
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className={collapsed ? "lg:hidden" : "block"}>{item.label}</span>
            </Link>
          );
        })}
        {!items.length ? (
          <p className={cn("px-3 py-2 text-sm text-white/50", collapsed ? "lg:hidden" : "block")}>Sonuç bulunamadı.</p>
        ) : null}
      </nav>
    </>
  );
}
