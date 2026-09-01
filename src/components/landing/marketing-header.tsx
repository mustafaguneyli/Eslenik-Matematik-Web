"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { Logo } from "@/components/common/logo";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/question-bank", label: "sorular" },
  { href: "/pdfs", label: "pdf" },
  { href: "/daily-question", label: "günün sorusu" },
  { href: "/progress", label: "ilerleme" },
];

export function MarketingHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[#fafafa]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full items-center justify-between gap-3 px-6 sm:px-10 lg:h-[4.5rem] lg:px-14 xl:px-20">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm lowercase tracking-wide text-[var(--muted)] transition hover:bg-white hover:text-[var(--foreground)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/oturum/misafir?next=/dashboard" className="hidden sm:block">
            <Button size="sm" className="bg-zinc-900 text-white hover:bg-zinc-800">
              Misafir olarak başla
            </Button>
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-800 lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-[var(--border)] bg-[#fafafa]/92 px-6 py-4 backdrop-blur-xl sm:px-10 lg:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-3 text-sm lowercase text-zinc-800"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-3">
            <Link href="/oturum/misafir?next=/dashboard" onClick={() => setOpen(false)}>
              <Button className="h-12 w-full bg-zinc-900 text-white hover:bg-zinc-800">Misafir olarak başla</Button>
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
