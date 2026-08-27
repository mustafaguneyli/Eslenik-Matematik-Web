import Link from "next/link";
import { Trophy, TimerReset, TrendingUp } from "lucide-react";

import { StudyResourceCard } from "@/components/study/resource-card";
import { TopicProgressBoard } from "@/components/study/topic-progress-board";
import { StudentShell } from "@/components/layout/student-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress";
import { SectionHeading } from "@/components/ui/section-heading";
import { requireUser } from "@/lib/auth";
import { DIFFICULTY_COLORS, DIFFICULTY_LABELS } from "@/lib/constants";
import { getDashboardData } from "@/lib/queries";
import { formatCompactNumber } from "@/lib/utils";

export default async function DashboardPage() {
  const user = await requireUser();
  const examType = user.profile?.examType ?? "TYT";
  const data = await getDashboardData(user.id, examType);
  const target = user.profile?.targetDailyQuestions ?? 30;
  const solvedToday = Math.min(user.profile?.totalSolved ?? 0, 18);
  const dailyProgress = (solvedToday / Math.max(1, target)) * 100;

  return (
    <StudentShell
      user={user}
      title="Bugünkü hedefini tamamlamaya hazır mısın?"
      description="Son kaldığın PDF, önerilen testler, eksik konular ve haftalık performansın tek çalışma akışında."
      actions={
        <div className="space-y-4 text-white">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-white/58">Bugünkü Tempo</p>
            <p className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold">
              {solvedToday} / {target} soru
            </p>
            <p className="mt-2 text-sm leading-7 text-white/76">
              Kısa bir tekrar turu günlük hedefi ve seri zincirini birlikte destekler.
            </p>
          </div>

          <div className="h-3 rounded-full bg-white/12">
            <div className="h-full rounded-full bg-white" style={{ width: `${dailyProgress}%` }} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[22px] border border-white/10 bg-white/8 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-white/56">Seri</p>
              <p className="mt-2 text-lg font-semibold">{user.profile?.streakCurrent ?? 0} gün</p>
            </div>
            <div className="rounded-[22px] border border-white/10 bg-white/8 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-white/56">Seçili Alan</p>
              <p className="mt-2 text-lg font-semibold">{examType}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/daily-question">
              <Button variant="secondary" size="sm">
                Günün Sorusu
              </Button>
            </Link>
            <Link href="/progress">
              <Button variant="ghost" size="sm">
                İlerlemeyi Gör
              </Button>
            </Link>
          </div>
        </div>
      }
    >
      <section className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <Card className="space-y-6">
          <SectionHeading title="Çalışmaya Devam Et" description="Kaldığın noktaya tek tıkla geri dön." />
          {data.pdfProgress ? (
            <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-4">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">
                  {data.pdfProgress.pdf.subject.name}
                </p>
                <h3 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--foreground)]">
                  {data.pdfProgress.pdf.title}
                </h3>
                <p className="text-sm text-[var(--muted)]">
                  {data.pdfProgress.completedQuestions} / {data.pdfProgress.pdf.questionCount} soru tamamlandı
                </p>
                <ProgressBar
                  value={(data.pdfProgress.completedQuestions / Math.max(1, data.pdfProgress.pdf.questionCount)) * 100}
                />
                <div className="flex flex-wrap gap-3">
                  <Link href={`/question-mode/${data.pdfProgress.pdf.slug}`}>
                    <Button>Devam Et</Button>
                  </Link>
                  <Link href={`/pdfs/${data.pdfProgress.pdf.slug}/viewer`}>
                    <Button variant="secondary">PDF&apos;yi Aç</Button>
                  </Link>
                </div>
              </div>

              <div className="rounded-[28px] bg-[var(--surface)] p-5">
                <p className="text-sm text-[var(--muted)]">Son çalışma özeti</p>
                <p className="mt-3 text-lg font-semibold text-[var(--foreground)]">{data.pdfProgress.pdf.topic.name}</p>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  {data.pdfProgress.correctAnswers} doğru · {data.pdfProgress.wrongAnswers} yanlış
                </p>
              </div>
            </div>
          ) : (
            <div className="rounded-[28px] border border-dashed border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--muted)]">
              Henüz bir soru setine başlanmadı. Konu seçip ilk sorularını çözerek akışı başlatabilirsin.
            </div>
          )}
        </Card>

        <Card className="space-y-4">
          <SectionHeading title="Haftalık Performans" description="Son 7 gün özeti" />
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-3xl bg-[var(--surface)] p-4">
              <p className="text-xs text-[var(--muted)]">Çözülen Soru</p>
              <p className="mt-2 text-2xl font-bold text-[var(--foreground)]">{data.weekly.solved}</p>
            </div>
            <div className="rounded-3xl bg-[var(--surface)] p-4">
              <p className="text-xs text-[var(--muted)]">Başarı Oranı</p>
              <p className="mt-2 text-2xl font-bold text-[var(--foreground)]">%{Math.round(data.weekly.successRate)}</p>
            </div>
            <div className="rounded-3xl bg-[var(--surface)] p-4">
              <p className="text-xs text-[var(--muted)]">İzlenen Video</p>
              <p className="mt-2 text-2xl font-bold text-[var(--foreground)]">{data.weekly.videoViews}</p>
            </div>
            <div className="rounded-3xl bg-[var(--surface)] p-4">
              <p className="text-xs text-[var(--muted)]">Çalışılan Dakika</p>
              <p className="mt-2 text-2xl font-bold text-[var(--foreground)]">{data.weekly.minutes}</p>
            </div>
          </div>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <TopicProgressBoard
          title="Geliştirmen gereken konular"
          description="Düşük başarı oranındaki başlıkları burada öncelik sırasıyla gör."
          items={data.weakTopics.map((topic) => ({
            label: topic.topic.name,
            value: Math.round(topic.successRate),
            subtitle: `${topic.solvedCount} soru çözüldü`,
            helper: `${topic.correctCount} doğru · ${topic.wrongCount} yanlış`,
          }))}
        />

        <div className="grid gap-6">
          <Card className="space-y-4">
            <SectionHeading title="Rozetler" description="Son kazandıkların" />
            <div className="space-y-3">
              {data.badges.length ? (
                data.badges.map((badge) => (
                  <div key={badge.id} className="flex items-center gap-3 rounded-3xl bg-[var(--surface)] p-4">
                    <div className="text-2xl">{badge.badge.icon}</div>
                    <div>
                      <p className="font-semibold text-[var(--foreground)]">{badge.badge.name}</p>
                      <p className="text-xs text-[var(--muted)]">{badge.badge.description}</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-3xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-5 text-sm text-[var(--muted)]">
                  Henüz rozet kazanılmadı.
                </div>
              )}
            </div>
          </Card>

          <Card className="space-y-4">
            <SectionHeading title="Bildirimler" description="Sana özel kısa hatırlatmalar" />
            <div className="space-y-3">
              {data.notifications.length ? (
                data.notifications.map((notification) => (
                  <div key={notification.id} className="rounded-3xl border border-[var(--border)] bg-white p-4">
                    <p className="font-semibold text-[var(--foreground)]">{notification.title}</p>
                    <p className="mt-1 text-sm text-[var(--muted)]">{notification.message}</p>
                  </div>
                ))
              ) : (
                <div className="rounded-3xl border border-dashed border-[var(--border)] bg-[var(--surface)] p-5 text-sm text-[var(--muted)]">
                  Şu anda yeni bildirim yok.
                </div>
              )}
            </div>
          </Card>
        </div>
      </section>

      <section className="grid gap-6">
        <div className="grid gap-6 xl:grid-cols-2">
          {data.recommendedPdfs.slice(0, 2).map((pdf) => (
            <StudyResourceCard
              key={pdf.id}
              title={pdf.title}
              description={pdf.description}
              examLabel={examType}
              subjectLabel={pdf.subject.name}
              topicLabel={pdf.topic.name}
              difficulty={pdf.difficulty}
              questionCount={pdf.questionCount}
              viewCount={pdf.viewCount}
              coverImage={pdf.coverImage}
              detailHref={`/pdfs/${pdf.slug}`}
              viewerHref={`/pdfs/${pdf.slug}/viewer`}
              questionHref={`/question-mode/${pdf.slug}`}
            />
          ))}
        </div>

        <Card className="space-y-4">
          <SectionHeading title="Son Eklenen PDF'ler" description="En yeni içeriklerden seçmeler" />
          <div className="grid gap-4 lg:grid-cols-2">
            {data.recentPdfs.map((pdf) => (
              <div key={pdf.id} className="rounded-3xl border border-[var(--border)] bg-white p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-[var(--foreground)]">{pdf.title}</p>
                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {pdf.subject.name} · {pdf.questionCount} soru · {formatCompactNumber(pdf.viewCount)} görüntüleme
                    </p>
                  </div>
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${DIFFICULTY_COLORS[pdf.difficulty]}`}>
                    {DIFFICULTY_LABELS[pdf.difficulty]}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link href={`/pdfs/${pdf.slug}`}>
                    <Button variant="ghost">Detaya Git</Button>
                  </Link>
                  <Link href={`/question-mode/${pdf.slug}`}>
                    <Button>Şimdi Çöz</Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {[
          { label: "Günün Derece Sorusu", value: "Şimdi çöz", icon: Trophy, href: "/daily-question" },
          { label: "İlerleme Paneli", value: "Grafikleri gör", icon: TrendingUp, href: "/progress" },
          { label: "Deneme ve Net", value: "Kayıt ekle", icon: TimerReset, href: "/mock-exams" },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <Link href={item.href} key={item.label}>
              <Card className="flex h-full items-center justify-between gap-4 transition hover:-translate-y-1">
                <div>
                  <p className="text-sm text-[var(--muted)]">{item.label}</p>
                  <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">{item.value}</p>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-[var(--primary-soft)] text-[var(--primary)]">
                  <Icon className="h-6 w-6" />
                </div>
              </Card>
            </Link>
          );
        })}
      </section>
    </StudentShell>
  );
}
