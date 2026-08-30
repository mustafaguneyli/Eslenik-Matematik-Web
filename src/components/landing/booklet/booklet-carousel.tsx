"use client";

import Link from "next/link";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { BookletCard } from "@/components/landing/booklet/booklet-card";
import { BOOKLET_ITEMS, BOOKLET_TOTAL } from "@/components/landing/booklet/booklet-data";

const CARD_GAP = 340;
const SWIPE_THRESHOLD = 56;

function wrappedOffset(index: number, active: number, total: number) {
  let diff = index - active;
  const half = total / 2;
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

function cardMotion(offset: number) {
  const abs = Math.abs(offset);
  const isCenter = offset === 0;

  return {
    x: offset * CARD_GAP,
    z: isCenter ? 72 : -90 - abs * 24,
    rotateY: offset * -42,
    scale: isCenter ? 1 : Math.max(0.72, 0.86 - abs * 0.05),
    opacity: abs > 2 ? 0 : 1 - abs * 0.12,
    filter: isCenter ? "blur(0px)" : `blur(${abs * 0.6}px)`,
  };
}

export function BookletCarousel() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = useCallback((dir: number) => {
    setDirection(dir);
    setActive((prev) => (prev + dir + BOOKLET_TOTAL) % BOOKLET_TOTAL);
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "ArrowRight") paginate(1);
      if (event.key === "ArrowLeft") paginate(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paginate]);

  function onDragEnd(_: unknown, info: PanInfo) {
    const impulse = info.offset.x + info.velocity.x * 0.15;
    if (impulse < -SWIPE_THRESHOLD) paginate(1);
    else if (impulse > SWIPE_THRESHOLD) paginate(-1);
  }

  const current = BOOKLET_ITEMS[active];

  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden text-zinc-900 lg:min-h-[calc(100svh-4.5rem)]">
      <p className="pointer-events-none absolute left-1/2 top-[7%] z-[1] -translate-x-1/2 text-center text-[10px] font-medium uppercase tracking-[0.32em] text-[var(--muted)] sm:top-[8%] sm:text-xs">
        LGS / TYT / AYT · Matematik çalışma alanı
      </p>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[42%] z-[1] -translate-y-1/2 select-none text-center font-sans text-[clamp(3rem,16vw,11rem)] font-bold uppercase tracking-tight text-zinc-400/18"
      >
        Eşlenik
      </div>

      <div className="relative z-10 flex min-h-[calc(100svh-4rem)] flex-1 flex-col items-center justify-center px-2 pb-16 pt-10 sm:px-4 sm:pb-20 lg:min-h-[calc(100svh-4.5rem)] lg:px-8">
        <button
          type="button"
          aria-label="Önceki kart"
          onClick={() => paginate(-1)}
          className="absolute left-2 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-zinc-400 transition hover:text-zinc-800 sm:left-5 sm:h-12 sm:w-12 lg:left-10 xl:left-16"
        >
          <ChevronLeft className="h-8 w-8" strokeWidth={1.25} />
        </button>

        <button
          type="button"
          aria-label="Sonraki kart"
          onClick={() => paginate(1)}
          className="absolute right-2 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-zinc-400 transition hover:text-zinc-800 sm:right-5 sm:h-12 sm:w-12 lg:right-10 xl:right-16"
        >
          <ChevronRight className="h-8 w-8" strokeWidth={1.25} />
        </button>

        <div className="flex w-full max-w-[min(100%,1400px)] flex-1 items-center justify-center">
          <motion.div
            className="relative h-[min(88vw,640px)] w-full min-w-0 cursor-grab active:cursor-grabbing sm:h-[min(80vh,680px)] lg:h-[min(84vh,720px)]"
            style={{ perspective: 1200, perspectiveOrigin: "50% 44%" }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.14}
            onDragEnd={onDragEnd}
          >
            <div className="relative h-full w-full" style={{ transformStyle: "preserve-3d" }}>
              {BOOKLET_ITEMS.map((item, index) => {
                const offset = wrappedOffset(index, active, BOOKLET_TOTAL);
                if (Math.abs(offset) > 2) return null;

                const target = cardMotion(offset);
                const isActive = offset === 0;

                return (
                  <motion.div
                    key={item.id}
                    className="absolute left-1/2 top-1/2"
                    style={{
                      transformStyle: "preserve-3d",
                      zIndex: 20 - Math.abs(offset),
                    }}
                    initial={false}
                    animate={{
                      x: `calc(-50% + ${target.x}px)`,
                      y: "-50%",
                      z: target.z,
                      rotateY: target.rotateY,
                      scale: target.scale,
                      opacity: target.opacity,
                      filter: target.filter,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 240,
                      damping: 28,
                      mass: 0.85,
                    }}
                  >
                    <Link
                      href={item.href}
                      className="block outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 focus-visible:ring-offset-2"
                      tabIndex={isActive ? 0 : -1}
                      aria-hidden={!isActive}
                    >
                      <BookletCard item={item} total={BOOKLET_TOTAL} isActive={isActive} />
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        <div className="mt-4 min-h-[3rem] text-center sm:mt-6">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              initial={{ opacity: 0, y: direction >= 0 ? 10 : -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: direction >= 0 ? -10 : 10 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-zinc-500">
                {String(active + 1).padStart(2, "0")} / {String(BOOKLET_TOTAL).padStart(2, "0")}
              </p>
              <p className="mt-2 font-sans text-sm text-zinc-600">{current.subtitle}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-5 flex items-center gap-2">
          {BOOKLET_ITEMS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-label={`${item.title} kartına geç`}
              onClick={() => {
                setDirection(index > active ? 1 : -1);
                setActive(index);
              }}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === active ? "w-8 bg-zinc-800" : "w-2.5 bg-zinc-300 hover:bg-zinc-400"
              }`}
            />
          ))}
        </div>
      </div>

      <a
        href="#basla"
        className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 text-zinc-400 transition hover:text-zinc-700"
      >
        <span className="text-[10px] uppercase tracking-[0.22em]">Kaydır</span>
        <ChevronDown className="h-4 w-4 animate-bounce" strokeWidth={1.5} />
      </a>
    </section>
  );
}
