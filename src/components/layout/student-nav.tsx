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
        const hasSublabel = "sublabel" in item && item.sublabel;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "rounded-full px-3 text-center transition duration-200 xl:px-3.5",
              hasSublabel ? "py-1.5" : "py-2",
              active
                ? "bg-zinc-900 !text-white shadow-[0_4px_14px_rgba(9,9,11,0.18)]"
                : "text-[var(--muted)] hover:bg-white/80 hover:!text-[var(--foreground)]",
            )}
          >
            <span
              className={cn(
                "block text-sm font-medium leading-tight",
                active ? "!text-white" : undefined,
              )}
            >
              {item.label}
            </span>
            {hasSublabel ? (
              <span
                className={cn(
                  "mt-0.5 block text-[10px] font-medium leading-none tracking-wide",
                  active ? "!text-white/70" : "text-[var(--muted)]",
                )}
              >
                {item.sublabel}
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
