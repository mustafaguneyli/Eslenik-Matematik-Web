"use client";

import { useState, useTransition } from "react";
import { CirclePlay, Flame } from "lucide-react";

import { answerDailyQuestionAction } from "@/lib/actions/student";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress";
import { getYoutubeEmbedUrl } from "@/lib/youtube";

export function DailyQuestionCard({
  question,
  optionStats,
  myAnswer,
}: {
  question: {
    id: string;
    questionText: string;
    optionA: string;
    optionB: string;
    optionC: string;
    optionD: string;
    optionE: string;
    correctOption: string;
    videoUrl: string | null;
  };
  optionStats: Array<{ option: string; ratio: number }>;
  myAnswer: { selectedOption: string; isCorrect: boolean } | null;
}) {
  const [selected, setSelected] = useState(myAnswer?.selectedOption ?? "");
  const [result, setResult] = useState<{ isCorrect: boolean; correctOption: string; alreadyAnswered: boolean } | null>(
    myAnswer ? { isCorrect: myAnswer.isCorrect, correctOption: question.correctOption, alreadyAnswered: true } : null,
  );
  const [pending, startTransition] = useTransition();
  const embed = getYoutubeEmbedUrl(question.videoUrl);
  const options = [
    { key: "A", label: question.optionA },
    { key: "B", label: question.optionB },
    { key: "C", label: question.optionC },
    { key: "D", label: question.optionD },
    { key: "E", label: question.optionE },
  ];

  return (
    <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
      <Card className="space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#fff3e8] px-4 py-2 text-sm font-semibold text-[#b45309]">
              <Flame className="h-4 w-4" />
              Günün Derece Sorusu
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold leading-tight text-[var(--foreground)]">
              {question.questionText}
            </h2>
          </div>
        </div>

        <div className="grid gap-3">
          {options.map((option) => {
            const selectedState = selected === option.key;

            return (
              <button
                key={option.key}
                type="button"
                onClick={() => setSelected(option.key)}
                className={`rounded-[28px] border px-5 py-4 text-left transition ${
                  selectedState
                    ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--primary)]"
                    : "border-[var(--border)] bg-white hover:border-[#c9d8f8] hover:bg-[var(--surface)]"
                }`}
              >
                <span className="font-semibold">{option.key})</span> {option.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            disabled={!selected || pending || !!result?.alreadyAnswered}
            onClick={() =>
              startTransition(async () => {
                const response = await answerDailyQuestionAction({ dailyQuestionId: question.id, selectedOption: selected });
                setResult(response);
              })
            }
          >
            {result?.alreadyAnswered ? "Bugün zaten cevapladın" : "Cevabı Gönder"}
          </Button>
          {embed ? (
            <a href="#gunun-sorusu-video">
              <Button variant="ghost">
                <CirclePlay className="h-4 w-4" />
                Çözümü İzle
              </Button>
            </a>
          ) : null}
        </div>

        {result ? (
          <div
            className={`rounded-[28px] p-5 ${
              result.isCorrect ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-100" : "bg-rose-50 text-rose-700 ring-1 ring-rose-100"
            }`}
          >
            <p className="text-lg font-semibold">{result.isCorrect ? "Doğru cevap" : "Yanlış cevap"}</p>
            <p className="mt-2 text-sm">
              Doğru seçenek: <span className="font-semibold">{result.correctOption}</span>
            </p>
          </div>
        ) : null}
      </Card>

      <div className="space-y-6">
        <Card className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Topluluk Verisi</p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
                Cevap dağılımı
              </h3>
            </div>
            <p className="text-sm text-[var(--muted)]">{result ? "Açık" : "Cevap sonrası görünür"}</p>
          </div>

          {result ? (
            <div className="space-y-4">
              {optionStats.map((item) => (
                <div key={item.option} className="rounded-[24px] border border-[var(--border)] bg-white p-4">
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-semibold text-[var(--foreground)]">{item.option}</span>
                    <span className="text-[var(--muted)]">%{Math.round(item.ratio)}</span>
                  </div>
                  <ProgressBar value={item.ratio} />
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-[28px] border border-dashed border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--muted)]">
              Önce soruyu cevapla, sonra diğer öğrencilerin hangi seçeneği işaretlediğini gör.
            </div>
          )}
        </Card>

        {embed ? (
          <Card id="gunun-sorusu-video" className="space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Video Çözüm</p>
              <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
                Adım adım anlatım
              </h3>
            </div>
            <div className="aspect-video overflow-hidden rounded-[24px] bg-slate-950">
              <iframe className="h-full w-full" src={embed} title="daily-question-video" allowFullScreen />
            </div>
          </Card>
        ) : null}
      </div>
    </div>
  );
}
