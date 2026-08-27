import { BarChart3, CircleHelp, FileText } from "lucide-react";

import { AdminShell } from "@/components/layout/admin-shell";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { formatCompactNumber } from "@/lib/utils";

export default async function AdminAnalyticsPage() {
  const user = await requireAdmin();
  const [pdfs, questions, topics, topicMap] = await Promise.all([
    db.pdfResource.findMany({ include: { topic: true }, orderBy: { viewCount: "desc" }, take: 6 }),
    db.question.findMany({ include: { pdf: true }, orderBy: { wrongCount: "desc" }, take: 6 }),
    db.userTopicStat.groupBy({
      by: ["topicId"],
      _sum: { solvedCount: true },
      orderBy: { _sum: { solvedCount: "desc" } },
      take: 6,
    }),
    db.topic.findMany(),
  ]);

  const maxPdfViews = Math.max(1, ...pdfs.map((pdf) => pdf.viewCount));
  const maxWrong = Math.max(1, ...questions.map((question) => question.wrongCount));
  const maxTopicSolved = Math.max(1, ...topics.map((topic) => topic._sum.solvedCount ?? 0));

  return (
    <AdminShell
      user={user}
      title="Analitik"
      description="İçerik tüketimini, zorlayıcı soruları ve hangi konuların daha yoğun çalışıldığını izleyin."
    >
      <section className="grid gap-6 xl:grid-cols-3">
        <Card className="space-y-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--surface)] text-[var(--primary)]">
              <FileText className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">PDF Analitiği</p>
              <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
                En çok görüntülenen PDF&apos;ler
              </h2>
            </div>
          </div>
          <div className="space-y-4">
            {pdfs.map((pdf) => (
              <div key={pdf.id} className="rounded-[24px] border border-[var(--border)] bg-white p-4">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-[var(--foreground)]">{pdf.title}</p>
                    <p className="mt-1 text-sm text-[var(--muted)]">{pdf.topic.name}</p>
                  </div>
                  <p className="text-sm font-semibold text-[var(--foreground)]">{formatCompactNumber(pdf.viewCount)}</p>
                </div>
                <ProgressBar value={(pdf.viewCount / maxPdfViews) * 100} />
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--surface)] text-[var(--primary)]">
              <CircleHelp className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Soru Analitiği</p>
              <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
                En çok zorlayan sorular
              </h2>
            </div>
          </div>
          <div className="space-y-4">
            {questions.map((question) => (
              <div key={question.id} className="rounded-[24px] border border-[var(--border)] bg-white p-4">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-[var(--foreground)]">
                      {question.pdf.title} · Soru {question.number}
                    </p>
                    <p className="mt-1 text-sm line-clamp-2 text-[var(--muted)]">{question.content}</p>
                  </div>
                  <p className="text-sm font-semibold text-[var(--foreground)]">{question.wrongCount}</p>
                </div>
                <ProgressBar value={(question.wrongCount / maxWrong) * 100} />
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--surface)] text-[var(--primary)]">
              <BarChart3 className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Konu Yoğunluğu</p>
              <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
                En çok çalışılan başlıklar
              </h2>
            </div>
          </div>
          <div className="space-y-4">
            {topics.map((topic) => (
              <div key={topic.topicId} className="rounded-[24px] border border-[var(--border)] bg-white p-4">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-[var(--foreground)]">
                      {topicMap.find((item) => item.id === topic.topicId)?.name ?? topic.topicId}
                    </p>
                    <p className="mt-1 text-sm text-[var(--muted)]">Toplam çözüm yoğunluğu</p>
                  </div>
                  <p className="text-sm font-semibold text-[var(--foreground)]">{formatCompactNumber(topic._sum.solvedCount ?? 0)}</p>
                </div>
                <ProgressBar value={((topic._sum.solvedCount ?? 0) / maxTopicSolved) * 100} />
              </div>
            ))}
          </div>
        </Card>
      </section>
    </AdminShell>
  );
}
