import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CirclePlay, Eye, MessageSquare, Target, TrendingUp } from "lucide-react";

import { CommentSection } from "@/components/comments/comment-section";
import { StudentShell } from "@/components/layout/student-shell";
import { Pill } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress";
import { requireUser } from "@/lib/auth";
import { DIFFICULTY_COLORS, DIFFICULTY_LABELS } from "@/lib/constants";
import { getPdfDetail } from "@/lib/queries";
import { formatCompactNumber } from "@/lib/utils";
import { getYoutubeEmbedUrl } from "@/lib/youtube";

export default async function PdfDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await requireUser();
  const pdf = await getPdfDetail(slug, user.id);

  if (!pdf) notFound();

  const videoUrl = getYoutubeEmbedUrl(pdf.youtubeUrl ?? pdf.videos[0]?.url);
  const progress = pdf.progress[0] ? (pdf.progress[0].completedQuestions / Math.max(1, pdf.questionCount)) * 100 : 0;

  return (
    <StudentShell
      user={user}
      title={pdf.title}
      description={pdf.description ?? "PDF, soru modu, yorumlar ve çözüm videoları aynı akışta hazır."}
      actions={
        <>
          <Link href={`/pdfs/${pdf.slug}/viewer`}>
            <Button variant="secondary">PDF&apos;yi Aç</Button>
          </Link>
          <Link href={`/question-mode/${pdf.slug}`}>
            <Button>Çözmeye Başla</Button>
          </Link>
        </>
      }
    >
      <section className="grid w-full gap-6 lg:grid-cols-2 2xl:grid-cols-[1.05fr_0.95fr]">
        <Card className="space-y-5">
          <div className="relative overflow-hidden rounded-[28px]">
            <Image
              src={pdf.coverImage || "/covers/tyt-problems.svg"}
              alt={pdf.title}
              width={720}
              height={960}
              className="h-[320px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-slate-950/0 to-transparent" />
            <div className="absolute left-5 top-5 flex flex-wrap gap-2">
              <Pill className={DIFFICULTY_COLORS[pdf.difficulty]}>{DIFFICULTY_LABELS[pdf.difficulty]}</Pill>
              <Pill className="bg-white text-[var(--foreground)] ring-[var(--border)]">{pdf.exam.name}</Pill>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-[24px] bg-[var(--surface)] p-4">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                <Eye className="h-3.5 w-3.5" />
                Görüntülenme
              </p>
              <p className="mt-3 text-2xl font-bold text-[var(--foreground)]">{formatCompactNumber(pdf.viewCount)}</p>
            </div>
            <div className="rounded-[24px] bg-[var(--surface)] p-4">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                <Target className="h-3.5 w-3.5" />
                Soru
              </p>
              <p className="mt-3 text-2xl font-bold text-[var(--foreground)]">{pdf.questionCount}</p>
            </div>
            <div className="rounded-[24px] bg-[var(--surface)] p-4">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                <CirclePlay className="h-3.5 w-3.5" />
                Video
              </p>
              <p className="mt-3 text-2xl font-bold text-[var(--foreground)]">{pdf.videos.length}</p>
            </div>
            <div className="rounded-[24px] bg-[var(--surface)] p-4">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                <MessageSquare className="h-3.5 w-3.5" />
                Yorum
              </p>
              <p className="mt-3 text-2xl font-bold text-[var(--foreground)]">{pdf.comments.length}</p>
            </div>
          </div>

          {pdf.progress[0] ? (
            <div className="rounded-[28px] border border-[var(--border)] bg-white p-5">
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="flex items-center gap-2 text-sm font-semibold text-[var(--foreground)]">
                  <TrendingUp className="h-4 w-4 text-[var(--primary)]" />
                  İlerleme durumun
                </p>
                <p className="text-sm font-semibold text-[var(--primary)]">%{Math.round(progress)}</p>
              </div>
              <ProgressBar value={progress} />
            </div>
          ) : null}
        </Card>

        <Card className="space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">PDF Bilgileri</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              İçerik özeti
            </h2>
          </div>

          <div className="grid gap-3 text-sm">
            <div className="rounded-[24px] bg-[var(--surface)] p-4">
              <p className="text-[var(--muted)]">Konum</p>
              <p className="mt-2 font-semibold text-[var(--foreground)]">
                {pdf.exam.name} &gt; {pdf.subject.name} &gt; {pdf.topic.name}
                {pdf.subTopic ? ` > ${pdf.subTopic.name}` : ""}
              </p>
            </div>
            <div className="rounded-[24px] bg-[var(--surface)] p-4">
              <p className="text-[var(--muted)]">Cevap anahtarı</p>
              <p className="mt-2 font-semibold text-[var(--foreground)]">{pdf.answerKey ?? "Henüz eklenmedi"}</p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold text-[var(--foreground)]">Kazanımlar</h3>
            {pdf.outcomes.length ? (
              pdf.outcomes.map((link) => (
                <div key={link.learningOutcomeId} className="rounded-[24px] border border-[var(--border)] bg-white p-4 text-sm text-[var(--foreground)]">
                  {link.learningOutcome.title}
                </div>
              ))
            ) : (
              <div className="rounded-[24px] border border-dashed border-[var(--border)] bg-[var(--surface)] p-5 text-sm text-[var(--muted)]">
                Bu içerik için henüz kazanım bilgisi eklenmedi.
              </div>
            )}
          </div>
        </Card>
      </section>

      <section className="grid w-full gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Soru Akışı</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              Bu PDF içindeki sorular
            </h2>
          </div>
          <div className="space-y-4">
            {pdf.questions.map((question) => (
              <div key={question.id} className="rounded-[24px] border border-[var(--border)] bg-white p-4">
                <p className="font-semibold text-[var(--foreground)]">Soru {question.number}</p>
                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{question.content}</p>
              </div>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <Card id="video" className="space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Çözüm Videosu</p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
                İçerik içinden ayrılmadan izle
              </h2>
            </div>

            {videoUrl ? (
              <div className="space-y-4">
                <div className="aspect-video overflow-hidden rounded-[28px] bg-slate-950">
                  <iframe
                    src={videoUrl}
                    title={`${pdf.title} çözüm videosu`}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <p className="text-sm text-[var(--muted)]">
                  Video çözümü izledikten sonra soru moduna dönerek aynı konudan devam edebilirsin.
                </p>
              </div>
            ) : (
              <div className="rounded-[24px] border border-dashed border-[var(--border)] bg-[var(--surface)] p-5 text-sm text-[var(--muted)]">
                Bu içerik için henüz video çözüm eklenmedi.
              </div>
            )}
          </Card>

          <CommentSection
            pdfId={pdf.id}
            comments={pdf.comments.map((comment) => ({
              id: comment.id,
              authorName: comment.authorName,
              content: comment.content,
              likeCount: comment.likeCount,
              createdAt: comment.createdAt,
              user: comment.user,
            }))}
          />
        </div>
      </section>
    </StudentShell>
  );
}
