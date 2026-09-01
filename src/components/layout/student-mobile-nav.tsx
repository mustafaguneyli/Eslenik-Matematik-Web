"use client";

import Link from "next/link";
import { BookOpenText, BrainCircuit, ChartPie, Home, UserRound } from "lucide-react";
import { usePathname } from "next/navigation";

import { mobileNavigation } from "@/lib/constants";
import { cn } from "@/lib/utils";

const icons = {
  "/dashboard": Home,
  "/pdfs": BookOpenText,
  "/dagilim": ChartPie,
  "/daily-question": BrainCircuit,
  "/profile": UserRound,
} as const;

export function StudentMobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-3 bottom-3 z-30 rounded-[22px] border border-white/60 bg-white/82 p-1.5 shadow-[var(--shadow)] backdrop-blur-2xl sm:inset-x-4 sm:bottom-4 lg:hidden">
      <div className="grid grid-cols-5 gap-0.5">
        {mobileNavigation.map((item) => {
          const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
          const Icon = icons[item.href as keyof typeof icons] ?? Home;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 rounded-[18px] px-1 py-2.5 transition duration-200",
                active ? "bg-zinc-900 !text-white shadow-sm" : "text-zinc-500 hover:bg-zinc-50 hover:!text-zinc-900",
              )}
            >
              <Icon className={cn("h-4 w-4", active && "!text-white")} strokeWidth={active ? 2.25 : 1.75} />
              <span className={cn("text-[9px] font-semibold leading-none sm:text-[10px]", active && "!text-white")}>
                {item.label.split(" ")[0]}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
