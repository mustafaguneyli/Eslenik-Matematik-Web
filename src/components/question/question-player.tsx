"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { BlockMath } from "react-katex";
import { ArrowLeft, ArrowRight, Bookmark, Heart, PlayCircle } from "lucide-react";
import type { QuestionOption } from "@prisma/client";
import { FavoriteType } from "@prisma/client";

import { answerQuestionAction, toggleFavoriteAction, toggleSavedQuestionAction } from "@/lib/actions/student";
import { Pill } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress";
import { DIFFICULTY_COLORS, DIFFICULTY_LABELS } from "@/lib/constants";
import { getYoutubeEmbedUrl } from "@/lib/youtube";

type Question = {
  id: string;
  number: number;
  content: string;
  latex: string | null;
  difficulty: "EASY" | "MEDIUM" | "HARD";
  correctOption: string;
  explanation: string | null;
  videoUrl: string | null;
  options: QuestionOption[];
};

export function QuestionPlayer({
  questions,
  pdfSlug,
}: {
  questions: Question[];
  pdfSlug: string;
}) {
  const [index, setIndex] = useState(0);
  const question = questions[index];
  const progress = ((index + 1) / questions.length) * 100;

  return (
    <div className="space-y-6">
      <Card className="space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Soru Deneyimi</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--foreground)]">
              Soru {question.number} / {questions.length}
            </h2>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
              Önce soruyu çöz, sonra açıklamayı ve varsa video çözümü incele.
            </p>
          </div>
          <Pill className={DIFFICULTY_COLORS[question.difficulty]}>{DIFFICULTY_LABELS[question.difficulty]}</Pill>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm text-[var(--muted)]">
            <span>Genel ilerleme</span>
            <span>%{Math.round(progress)}</span>
          </div>
          <ProgressBar value={progress} />
        </div>
      </Card>

      <QuestionStep
        key={question.id}
        question={question}
        pdfSlug={pdfSlug}
        isFirst={index === 0}
        isLast={index === questions.length - 1}
        onNext={() => setIndex((value) => Math.min(questions.length - 1, value + 1))}
        onPrevious={() => setIndex((value) => Math.max(0, value - 1))}
      />
    </div>
  );
}

function QuestionStep({
  question,
  pdfSlug,
  isFirst,
  isLast,
  onNext,
  onPrevious,
}: {
  question: Question;
  pdfSlug: string;
  isFirst: boolean;
  isLast: boolean;
  onNext: () => void;
  onPrevious: () => void;
}) {
  const [selectedOption, setSelectedOption] = useState<string>("");
  const [result, setResult] = useState<{ isCorrect: boolean; correctOption: string; explanation: string | null } | null>(null);
  const [savedState, setSavedState] = useState<"LATER" | null>(null);
  const [favorite, setFavorite] = useState(false);
  const [pending, startTransition] = useTransition();
  const sortedOptions = useMemo(() => [...question.options].sort((a, b) => a.key.localeCompare(b.key)), [question.options]);
  const embedUrl = getYoutubeEmbedUrl(question.videoUrl);
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  return (
    <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
      <Card className="space-y-6">
        <div className="space-y-5">
          <div className="rounded-[28px] bg-[var(--surface)] p-5">
            <p className="text-lg leading-8 text-[var(--foreground)]">{question.content}</p>
            {question.latex ? (
              <div className="mt-4 overflow-x-auto rounded-2xl bg-white p-4">
                <BlockMath math={question.latex} />
              </div>
            ) : null}
          </div>

          <div className="grid gap-3">
            {sortedOptions.map((option) => {
              const active = selectedOption === option.key;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedOption(option.key)}
                  className={`rounded-[28px] border px-5 py-4 text-left transition ${
                    active
                      ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]"
                      : "border-[var(--border)] bg-white hover:border-[#bcd1ff] hover:bg-[var(--surface)]"
                  }`}
                >
                  <span className="font-semibold">{option.key})</span> {option.text}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            onClick={() =>
              startTransition(async () => {
                const response = await answerQuestionAction({
                  questionId: question.id,
                  selectedOption,
                  timeSpentSeconds: Math.max(15, Math.round((Date.now() - startedAtRef.current) / 1000)),
                });
                setResult(response);
              })
            }
            disabled={!selectedOption || pending}
          >
            Cevabı Kontrol Et
          </Button>

          <Button
            variant="secondary"
            onClick={() =>
              startTransition(async () => {
                await toggleSavedQuestionAction({ questionId: question.id, type: "LATER" });
                setSavedState((prev) => (prev === "LATER" ? null : "LATER"));
              })
            }
          >
            <Bookmark className="h-4 w-4" />
            {savedState ? "Listeye Eklendi" : "Daha Sonra Çöz"}
          </Button>

          <Button
            variant="ghost"
            onClick={() =>
              startTransition(async () => {
                await toggleFavoriteAction({ type: FavoriteType.QUESTION, targetId: question.id });
                setFavorite((prev) => !prev);
              })
            }
          >
            <Heart className={`h-4 w-4 ${favorite ? "fill-current" : ""}`} />
            Favori
          </Button>
        </div>

        {result ? (
          <div
            className={`rounded-[28px] p-5 ring-1 ${
              result.isCorrect ? "bg-emerald-50 text-emerald-700 ring-emerald-100" : "bg-rose-50 text-rose-700 ring-rose-100"
            }`}
          >
            <p className="text-lg font-semibold">{result.isCorrect ? "Doğru cevap" : "Yanlış cevap"}</p>
            <p className="mt-2 text-sm">
              Doğru cevap: <span className="font-semibold">{result.correctOption}</span>
            </p>
            {result.explanation ? <p className="mt-3 text-sm leading-7">{result.explanation}</p> : null}
          </div>
        ) : null}

        <div className="flex items-center justify-between gap-3">
          <Button variant="ghost" onClick={onPrevious} disabled={isFirst}>
            <ArrowLeft className="h-4 w-4" />
            Önceki Soru
          </Button>
          <Button variant="secondary" onClick={onNext} disabled={isLast}>
            Sonraki Soru
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </Card>

      <div className="space-y-6">
        <Card className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Çözüm Alanı</p>
            <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              Açıklama ve ipuçları
            </h3>
          </div>

          {result?.explanation ? (
            <div className="rounded-[28px] border border-[var(--border)] bg-white p-5">
              <p className="text-sm leading-7 text-[var(--foreground)]">{result.explanation}</p>
            </div>
          ) : (
            <div className="rounded-[28px] border border-dashed border-[var(--border)] bg-[var(--surface)] p-5 text-sm text-[var(--muted)]">
              Açıklama kısmı cevap kontrolünden sonra burada görünür.
            </div>
          )}
        </Card>

        {embedUrl ? (
          <Card className="space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Video Çözüm</p>
              <h3 className="mt-2 flex items-center gap-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
                <PlayCircle className="h-5 w-5 text-[var(--primary)]" />
                Adım adım anlatım
              </h3>
            </div>

            <div className="aspect-video overflow-hidden rounded-[24px] bg-slate-950">
              <iframe
                className="h-full w-full"
                src={embedUrl}
                title={`${pdfSlug}-${question.number}-video`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </Card>
        ) : (
          <Card className="space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Video Çözüm</p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
                Bu soru için video eklenmemiş
              </h3>
            </div>
            <p className="text-sm leading-7 text-[var(--muted)]">
              Video çözüm eklendiğinde bu alanda doğrudan izleyebilirsin.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
