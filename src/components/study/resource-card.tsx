import Image from "next/image";
import Link from "next/link";
import { BookOpenText, CirclePlay, Eye, FileText, MessageSquare, Target } from "lucide-react";
import type { Difficulty } from "@prisma/client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress";
import { DIFFICULTY_COLORS, DIFFICULTY_LABELS } from "@/lib/constants";
import { cn, formatCompactNumber } from "@/lib/utils";

type StudyResourceCardProps = {
  title: string;
  description?: string | null;
  examLabel: string;
  subjectLabel: string;
  topicLabel: string;
  subTopicLabel?: string | null;
  difficulty: Difficulty;
  questionCount: number;
  viewCount: number;
  commentCount?: number;
  progressValue?: number | null;
  hasVideo?: boolean;
  coverImage?: string | null;
  detailHref: string;
  viewerHref?: string;
  questionHref?: string;
  className?: string;
  orientation?: "vertical" | "horizontal";
};

export function StudyResourceCard({
  title,
  description,
  examLabel,
  subjectLabel,
  topicLabel,
  subTopicLabel,
  difficulty,
  questionCount,
  viewCount,
  commentCount,
  progressValue,
  hasVideo = false,
  coverImage,
  detailHref,
  viewerHref,
  questionHref,
  className,
  orientation = "vertical",
}: StudyResourceCardProps) {
  const isHorizontal = orientation === "horizontal";

  return (
    <Card
      className={cn(
        "card-interactive overflow-hidden p-0",
        isHorizontal ? "grid gap-0 lg:grid-cols-[248px_1fr]" : "h-full",
        className,
      )}
      variant="elevated"
    >
      <div className={cn("relative overflow-hidden", isHorizontal ? "min-h-[248px]" : "min-h-[220px]")}>
        {coverImage ? (
          <Image src={coverImage} alt={title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 248px" />
        ) : null}
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-br from-zinc-800 via-zinc-700 to-zinc-900",
            coverImage ? "mix-blend-multiply opacity-75" : "",
          )}
        />
        <div className="grid-pattern absolute inset-0 opacity-70" />
        <div className="relative flex h-full flex-col justify-between p-5 text-white">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-white/18 px-3 py-1 text-xs font-semibold backdrop-blur-sm">{examLabel}</span>
            <span className="rounded-full bg-white/18 px-3 py-1 text-xs font-semibold backdrop-blur-sm">{subjectLabel}</span>
          </div>
          <div className="space-y-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/14 backdrop-blur-sm">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-white/74">{topicLabel}</p>
              <h3 className="mt-2 text-2xl font-bold leading-tight">{title}</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-5 p-5 md:p-6">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${DIFFICULTY_COLORS[difficulty]}`}>
              {DIFFICULTY_LABELS[difficulty]}
            </span>
            {subTopicLabel ? (
              <span className="rounded-full bg-[var(--surface)] px-3 py-1 text-xs font-medium text-[var(--muted)]">
                {subTopicLabel}
              </span>
            ) : null}
            {hasVideo ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#e8f7f4] px-3 py-1 text-xs font-medium text-[var(--accent)]">
                <CirclePlay className="h-3.5 w-3.5" />
                Video çözüm
              </span>
            ) : null}
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-[var(--foreground)]">
              {subjectLabel} · {topicLabel}
            </p>
            <p className="text-sm leading-7 text-[var(--muted)]">
              {description ?? "Bu içerik için açıklama yakında eklenecek."}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-[var(--surface)] p-3">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                <Target className="h-3.5 w-3.5" />
                Soru
              </p>
              <p className="mt-2 text-lg font-bold text-[var(--foreground)]">{questionCount}</p>
            </div>
            <div className="rounded-2xl bg-[var(--surface)] p-3">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                <Eye className="h-3.5 w-3.5" />
                Görüntüleme
              </p>
              <p className="mt-2 text-lg font-bold text-[var(--foreground)]">{formatCompactNumber(viewCount)}</p>
            </div>
            <div className="rounded-2xl bg-[var(--surface)] p-3">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
                <MessageSquare className="h-3.5 w-3.5" />
                Yorum
              </p>
              <p className="mt-2 text-lg font-bold text-[var(--foreground)]">{commentCount ?? 0}</p>
            </div>
          </div>

          {typeof progressValue === "number" ? (
            <div className="rounded-2xl border border-[var(--border)] bg-white p-4">
              <div className="mb-2 flex items-center justify-between gap-3">
                <p className="flex items-center gap-2 text-sm font-semibold text-[var(--foreground)]">
                  <BookOpenText className="h-4 w-4 text-[var(--primary)]" />
                  İlerleme
                </p>
                <p className="text-sm font-semibold text-[var(--primary)]">%{Math.round(progressValue)}</p>
              </div>
              <ProgressBar value={progressValue} />
            </div>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-3">
          {questionHref ? (
            <Link href={questionHref}>
              <Button>Çözmeye Başla</Button>
            </Link>
          ) : null}
          <Link href={detailHref}>
            <Button variant={questionHref ? "secondary" : "primary"}>{questionHref ? "PDF'yi Görüntüle" : "Detayı Aç"}</Button>
          </Link>
          {viewerHref ? (
            <Link href={viewerHref}>
              <Button variant="ghost">İçeride Aç</Button>
            </Link>
          ) : null}
        </div>
      </div>
    </Card>
  );
}
