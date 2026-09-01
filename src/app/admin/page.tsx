import Link from "next/link";
import { Eye, FileText, MessageSquare, PlayCircle, Plus, SlidersHorizontal, UserRound, WandSparkles } from "lucide-react";

import { AdminEmptyState } from "@/components/admin/admin-empty-state";
import { AdminSection } from "@/components/admin/admin-section";
import { AdminStatCard } from "@/components/admin/admin-stat-card";
import { AdminShell } from "@/components/layout/admin-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { requireAdmin } from "@/lib/auth";
import { getAdminOverview } from "@/lib/queries";
import { formatCompactNumber } from "@/lib/utils";

const quickLinks = [
  { href: "/yonetim/pdfs", label: "PDF Ekle", icon: Plus },
  { href: "/yonetim/questions", label: "Soru Ekle", icon: WandSparkles },
  { href: "/yonetim/distribution", label: "Dağılım", icon: SlidersHorizontal },
  { href: "/yonetim/comments", label: "Yorumlar", icon: MessageSquare },
];

export default async function AdminDashboardPage() {
  const user = await requireAdmin();
  const data = await getAdminOverview();

  const metrics = [
    { label: "Toplam Kullanıcı", value: data.totals.totalUsers, icon: UserRound, tone: "default" as const },
    { label: "Aktif Kullanıcı", value: data.totals.activeUsers, icon: UserRound, tone: "success" as const },
    { label: "Toplam PDF", value: data.totals.totalPdfs, icon: FileText, tone: "accent" as const },
    { label: "Toplam Soru", value: data.totals.totalQuestions, icon: WandSparkles, tone: "accent" as const },
    { label: "Bu Hafta Çözülen", value: data.totals.weeklySolutions, icon: Eye, tone: "success" as const },
    { label: "PDF Görüntülenme", value: data.totals.totalPdfViews, icon: FileText, tone: "default" as const },
    { label: "Video İzlenme", value: data.totals.totalVideoViews, icon: PlayCircle, tone: "default" as const },
    { label: "Toplam Yorum", value: data.totals.totalComments, icon: MessageSquare, tone: "warning" as const },
  ];

  return (
    <AdminShell
      user={user}
      title="Kontrol Paneli Özeti"
      description="İçerik performansı, kullanıcı aktivitesi ve moderasyon akışını tek yerden takip et."
      header="dashboard"
      actions={
        <>
          {quickLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Button key={link.href} asChild variant="secondary" className="border-white/15 bg-white/10 text-white hover:bg-white/16">
                <Link href={link.href}>
                  <Icon className="h-4 w-4" />
                  {link.label}
                </Link>
              </Button>
            );
          })}
        </>
      }
    >
      <section className="grid w-full grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4 lg:gap-4">
        {metrics.map((item) => (
          <AdminStatCard key={item.label} label={item.label} value={formatCompactNumber(item.value)} icon={item.icon} tone={item.tone} />
        ))}
      </section>

      <section className="grid w-full grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
        <Card className="w-full space-y-5 p-4 sm:p-5">
          <AdminSection
            eyebrow="En Popüler İçerikler"
            title="Öğrencilerin en sık açtığı PDF setleri"
            actions={
              <Button asChild variant="ghost" size="sm">
                <Link href="/yonetim/pdfs">Tüm PDF&apos;ler</Link>
              </Button>
            }
          >
            {data.popularPdfs.length ? (
              <div className="space-y-3">
                {data.popularPdfs.map((pdf) => (
                  <div key={pdf.id} className="rounded-[20px] border border-[var(--border)] bg-white p-4 sm:p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <p className="font-semibold text-[var(--foreground)]">{pdf.title}</p>
                        <p className="mt-1 text-sm text-[var(--muted)]">
                          {pdf.exam.name} · {pdf.topic.name}
                        </p>
                      </div>
                      <span className="inline-flex w-fit rounded-full bg-[var(--surface)] px-3 py-1 text-xs font-semibold text-[var(--primary)]">
                        {formatCompactNumber(pdf.viewCount)} görüntüleme
                      </span>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="rounded-2xl bg-[var(--surface)] p-3">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">Tamamlanma</p>
                        <p className="mt-2 text-lg font-bold text-[var(--foreground)]">{formatCompactNumber(pdf.completionCount)}</p>
                      </div>
                      <div className="rounded-2xl bg-[var(--surface)] p-3">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--muted)]">Ortalama Başarı</p>
                        <p className="mt-2 text-lg font-bold text-[var(--foreground)]">%{Math.round(pdf.averageSuccessRate)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <AdminEmptyState title="Henüz popüler PDF verisi yok." description="Öğrenciler PDF açtıkça burada görünür." />
            )}
          </AdminSection>
        </Card>

        <div className="grid w-full gap-4 lg:gap-5">
          <Card className="w-full space-y-5 p-4 sm:p-5">
            <AdminSection
              eyebrow="Moderasyon"
              title="Bekleyen yorumlar"
              actions={
                <Button asChild variant="ghost" size="sm">
                  <Link href="/yonetim/comments">Tümünü Gör</Link>
                </Button>
              }
            >
              {data.pendingComments.length ? (
                <div className="space-y-3">
                  {data.pendingComments.map((comment) => (
                    <div key={comment.id} className="rounded-[20px] border border-[var(--border)] bg-white p-4">
                      <p className="font-semibold text-[var(--foreground)]">
                        {comment.authorName ?? comment.user.profile?.displayName ?? comment.user.profile?.username ?? "Anonim"}
                      </p>
                      <p className="mt-1 text-sm text-[var(--muted)]">{comment.pdf.title}</p>
                      <p className="mt-3 line-clamp-3 text-sm leading-7 text-[var(--foreground)]">{comment.content}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <AdminEmptyState title="Bekleyen yorum yok." />
              )}
            </AdminSection>
          </Card>

          <Card className="w-full space-y-5 p-4 sm:p-5">
            <AdminSection eyebrow="Zor Sorular" title="En çok zorlayan içerikler">
              {data.difficultQuestions.length ? (
                <div className="space-y-3">
                  {data.difficultQuestions.map((question) => (
                    <div key={question.id} className="rounded-[20px] border border-[var(--border)] bg-white p-4">
                      <p className="font-semibold text-[var(--foreground)]">
                        {question.pdf.title} · Soru {question.number}
                      </p>
                      <p className="mt-1 text-sm text-[var(--muted)]">{question.wrongCount} yanlış işaretlenme</p>
                    </div>
                  ))}
                </div>
              ) : (
                <AdminEmptyState title="Zor soru verisi henüz oluşmadı." />
              )}
            </AdminSection>
          </Card>
        </div>
      </section>
    </AdminShell>
  );
}
