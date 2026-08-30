"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { studentNavigation } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function StudentNav() {
  const pathname = usePathname();

  return (
    <nav className="hidden min-w-0 flex-1 items-center justify-center gap-1 lg:flex">
      {studentNavigation.map((item) => {
        const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition duration-200 xl:px-3.5",
              active
                ? "bg-zinc-900 text-white shadow-[0_4px_14px_rgba(9,9,11,0.18)]"
                : "text-[var(--muted)] hover:bg-white/80 hover:text-[var(--foreground)]",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
