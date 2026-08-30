"use client";

import { useState, useTransition } from "react";
import { ArrowRightLeft, Heart } from "lucide-react";
import { FavoriteType } from "@prisma/client";

import { toggleFavoriteAction } from "@/lib/actions/student";
import { Button } from "@/components/ui/button";

type Flashcard = {
  id: string;
  title: string;
  front: string;
  back: string;
  category: string;
  isFavorite: boolean;
};

export function FlashcardGrid({ cards }: { cards: Flashcard[] }) {
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [favorites, setFavorites] = useState<Record<string, boolean>>(
    Object.fromEntries(cards.map((card) => [card.id, card.isFavorite])),
  );
  const [, startTransition] = useTransition();
  const toggleCard = (cardId: string) => {
    setFlipped((prev) => ({ ...prev, [cardId]: !prev[cardId] }));
  };

  return (
    <div className="grid w-full gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {cards.map((card) => {
        const isFlipped = !!flipped[card.id];
        const isFavorite = !!favorites[card.id];

        return (
          <div key={card.id} className="group [perspective:1200px]">
            <div
              role="button"
              tabIndex={0}
              className="block w-full cursor-pointer text-left focus-visible:outline-none"
              onClick={() => toggleCard(card.id)}
              onKeyDown={(event) => {
                if (event.key !== "Enter" && event.key !== " ") return;
                event.preventDefault();
                toggleCard(card.id);
              }}
              aria-pressed={isFlipped}
              aria-label={`${card.title} kartini ${isFlipped ? "on yuze" : "arka yuze"} cevir`}
            >
              <div
                className={`relative min-h-[300px] rounded-[30px] transition duration-500 group-focus-within:ring-4 group-focus-within:ring-[#d8e6ff] [transform-style:preserve-3d] ${
                  isFlipped ? "[transform:rotateY(180deg)]" : ""
                }`}
              >
                <div className="card-surface absolute inset-0 rounded-[30px] p-0 [backface-visibility:hidden]">
                  <div className="flex h-full flex-col justify-between">
                    <div className="rounded-t-[30px] bg-[var(--surface)] px-5 py-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[var(--primary)]">
                          {card.category}
                        </span>
                        <span className="inline-flex items-center gap-2 text-sm text-[var(--muted)]">
                          <ArrowRightLeft className="h-4 w-4" />
                          Dokun ve çevir
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                      <div className="space-y-4">
                        <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
                          {card.title}
                        </h3>
                        <p className="text-lg leading-8 text-[var(--foreground)]">{card.front}</p>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <p className="text-sm text-[var(--muted)]">Kartı çevirmek için tekrar dokun</p>
                        <Button
                          type="button"
                          variant={isFavorite ? "primary" : "ghost"}
                          size="sm"
                          onClick={(event) => {
                            event.stopPropagation();
                            startTransition(async () => {
                              await toggleFavoriteAction({ type: FavoriteType.FLASHCARD, targetId: card.id });
                              setFavorites((prev) => ({ ...prev, [card.id]: !prev[card.id] }));
                            });
                          }}
                        >
                          <Heart className={`h-4 w-4 ${isFavorite ? "fill-current" : ""}`} />
                          Favori
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0 rounded-[30px] bg-gradient-to-br from-[#173b93] via-[#2563eb] to-[#0f9f8f] p-0 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <div className="grid-pattern flex h-full flex-col justify-between rounded-[30px] p-6">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/70">Cevap</p>
                      <p className="mt-5 text-lg leading-8">{card.back}</p>
                    </div>
                    <div className="space-y-3">
                      <p className="text-sm text-white/74">Masaüstünde tıkla, mobilde dokunarak tekrar ön yüze dön.</p>
                      <div className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-2 text-sm font-medium">
                        <ArrowRightLeft className="h-4 w-4" />
                        Tekrar çevir
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
