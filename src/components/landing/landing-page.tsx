import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { BookletCarousel } from "@/components/landing/booklet/booklet-carousel";
import { MarketingFooter } from "@/components/landing/marketing-footer";
import { MarketingHeader } from "@/components/landing/marketing-header";
import { Button } from "@/components/ui/button";

export function LandingPageView() {
  return (
    <div className="min-h-screen">
      <MarketingHeader />

      <main>
        <BookletCarousel />

        <section id="basla" className="border-t border-[var(--border)]">
          <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-6 py-20 text-center sm:px-10 sm:py-24 lg:py-28">
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[var(--muted)]">Hazır mısın?</p>
            <h2 className="mt-5 max-w-3xl font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl md:text-6xl">
              Hazırsan birkaç saniye yeter.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-[var(--muted)] sm:mt-6 sm:text-lg sm:leading-9">
              Misafir olarak gir. Sınavını seç. İlk soruyu çöz. Kayıt sonra da olur; şimdi çalışma.
            </p>
            <div className="mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row">
              <Link href="/oturum/misafir?next=/dashboard">
                <Button size="lg" className="h-12 w-full bg-zinc-900 px-7 text-white hover:bg-zinc-800 sm:h-14 sm:w-auto">
                  Misafir olarak başla
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/question-bank">
                <Button
                  size="lg"
                  variant="ghost"
                  className="h-12 w-full border-[var(--border)] bg-white px-7 text-zinc-800 shadow-[0_1px_2px_rgba(9,9,11,0.04)] hover:bg-zinc-50 sm:h-14 sm:w-auto"
                >
                  Soru bankası
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <MarketingFooter />
    </div>
  );
}
