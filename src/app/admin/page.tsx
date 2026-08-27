import { Eye, FileText, MessageSquare, PlayCircle, UserRound, WandSparkles } from "lucide-react";

import { AdminShell } from "@/components/layout/admin-shell";
import { Card } from "@/components/ui/card";
import { requireAdmin } from "@/lib/auth";
import { getAdminOverview } from "@/lib/queries";
import { formatCompactNumber } from "@/lib/utils";

const overviewIcons = [UserRound, UserRound, FileText, WandSparkles, Eye, PlayCircle, MessageSquare];

export default async function AdminDashboardPage() {
  const user = await requireAdmin();
  const data = await getAdminOverview();

  const metrics = [
    { label: "Toplam Kullanıcı", value: data.totals.totalUsers },
    { label: "Aktif Kullanıcı", value: data.totals.activeUsers },
    { label: "Toplam PDF", value: data.totals.totalPdfs },
    { label: "Toplam Soru", value: data.totals.totalQuestions },
    { label: "Bu Hafta Çözülen", value: data.totals.weeklySolutions },
    { label: "PDF Görüntülenme", value: data.totals.totalPdfViews },
    { label: "Video İzlenme", value: data.totals.totalVideoViews },
    { label: "Toplam Yorum", value: data.totals.totalComments },
  ];

  return (
    <AdminShell
      user={user}
      title="Kontrol Paneli Özeti"
      description="İçerik performansı, kullanıcı aktivitesi ve moderasyon akışını tek yerden takip et."
    >
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((item, index) => {
          const Icon = overviewIcons[index % overviewIcons.length];

          return (
            <Card key={item.label} className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--surface)] text-[var(--primary)]">
                  <Icon className="h-4 w-4" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">{item.label}</p>
              </div>
              <p className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--foreground)]">
                {formatCompactNumber(item.value)}
              </p>
            </Card>
          );
        })}
      </section>

      <section className="mt-6 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">En Popüler İçerikler</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              Öğrencilerin en sık açtığı PDF setleri
            </h2>
          </div>
          <div className="space-y-4">
            {data.popularPdfs.map((pdf) => (
              <div key={pdf.id} className="rounded-[28px] border border-[var(--border)] bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-[var(--foreground)]">{pdf.title}</p>
                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {pdf.exam.name} · {pdf.topic.name}
                    </p>
                  </div>
                  <div className="rounded-full bg-[var(--surface)] px-3 py-1 text-xs font-semibold text-[var(--primary)]">
                    {formatCompactNumber(pdf.viewCount)} görüntüleme
                  </div>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-[var(--surface)] p-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Tamamlanma</p>
                    <p className="mt-2 text-lg font-bold text-[var(--foreground)]">{formatCompactNumber(pdf.completionCount)}</p>
                  </div>
                  <div className="rounded-2xl bg-[var(--surface)] p-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Ortalama Başarı</p>
                    <p className="mt-2 text-lg font-bold text-[var(--foreground)]">%{Math.round(pdf.averageSuccessRate)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="grid gap-6">
          <Card className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Moderasyon</p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
                Bekleyen yorumlar
              </h2>
            </div>
            {data.pendingComments.length ? (
              <div className="space-y-3">
                {data.pendingComments.map((comment) => (
                  <div key={comment.id} className="rounded-[24px] border border-[var(--border)] bg-white p-4">
                    <p className="font-semibold text-[var(--foreground)]">
                      {comment.authorName ?? comment.user.profile?.displayName ?? comment.user.profile?.username ?? "Anonim"}
                    </p>
                    <p className="mt-1 text-sm text-[var(--muted)]">{comment.pdf.title}</p>
                    <p className="mt-3 text-sm leading-7 text-[var(--foreground)]">{comment.content}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-[24px] border border-dashed border-[var(--border)] bg-[var(--surface)] p-5 text-sm text-[var(--muted)]">
                Şu anda bekleyen yorum bulunmuyor.
              </div>
            )}
          </Card>

          <Card className="space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Zor Sorular</p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
                En çok zorlayan içerikler
              </h2>
            </div>
            <div className="space-y-3">
              {data.difficultQuestions.map((question) => (
                <div key={question.id} className="rounded-[24px] border border-[var(--border)] bg-white p-4">
                  <p className="font-semibold text-[var(--foreground)]">
                    {question.pdf.title} · Soru {question.number}
                  </p>
                  <p className="mt-1 text-sm text-[var(--muted)]">{question.wrongCount} yanlış işaretlenme</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>
    </AdminShell>
  );
}
