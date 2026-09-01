import { ClipboardList, LineChart } from "lucide-react";

import { NetProgressChart } from "@/components/charts/net-progress-chart";
import { TopicPerformanceChart } from "@/components/charts/topic-performance-chart";
import { StreakSummaryCard } from "@/components/study/streak-summary-card";
import { TopicProgressBoard } from "@/components/study/topic-progress-board";
import { StudentShell } from "@/components/layout/student-shell";
import { Card } from "@/components/ui/card";
import { requireUser } from "@/lib/auth";
import { getProgressData } from "@/lib/queries";

export default async function ProgressPage() {
  const user = await requireUser();
  const data = await getProgressData(user.id);

  const netSeries = data.mockExams.map((item) => ({
    label: new Intl.DateTimeFormat("tr-TR", { day: "2-digit", month: "short" }).format(item.createdAt),
    value: item.totalNet,
  }));

  const topicSeries = data.topicStats.map((item) => ({
    label: item.topic.name,
    value: Math.round(item.successRate),
  }));

  const delta = data.mockExams.length >= 2 ? data.mockExams.at(-1)!.totalNet - data.mockExams[0].totalNet : 0;

  return (
    <StudentShell
      user={user}
      variant="compact"
      eyebrow="İlerleme"
      title="İlerleme ve Analiz"
      description="Net değişimini, konu başarılarını ve tekrar önceliklerini sade bir çalışma panelinde takip et."
    >
      <section className="grid w-full gap-6 lg:grid-cols-2 2xl:grid-cols-[0.95fr_1.05fr]">
        <StreakSummaryCard
          currentStreak={user.profile?.streakCurrent ?? 0}
          bestStreak={user.profile?.streakBest ?? 0}
          totalStudyDays={data.streakDaysTotal}
          totalStudyMinutes={user.profile?.totalStudyMinutes ?? 0}
          targetDailyQuestions={user.profile?.targetDailyQuestions ?? 30}
          recentDates={data.streakDays.map((item) => item.date)}
        />

        <TopicProgressBoard
          title="Konu performans görünümü"
          description="En çok çalıştığın başlıklarda hangi seviyede olduğunu anında gör."
          items={data.topicStats.map((item) => ({
            label: item.topic.name,
            value: Math.round(item.successRate),
            subtitle: `${item.solvedCount} soru çözüldü`,
            helper: `${item.correctCount} doğru · ${item.wrongCount} yanlış`,
          }))}
        />
      </section>

      <section className="grid w-full gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Net Grafiği</p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
                Son deneme trendi
              </h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Son ölçüme göre değişim: {delta > 0 ? "+" : ""}
                {delta.toFixed(2)} net
              </p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--surface)] text-[var(--primary)]">
              <LineChart className="h-4 w-4" />
            </div>
          </div>
          <NetProgressChart data={netSeries} />
        </Card>

        <Card className="space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Konu Dağılımı</p>
              <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
                Başarı oranı karşılaştırması
              </h2>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--surface)] text-[var(--primary)]">
              <ClipboardList className="h-4 w-4" />
            </div>
          </div>
          <TopicPerformanceChart data={topicSeries} />
        </Card>
      </section>

      <section className="grid w-full gap-6 lg:grid-cols-2 2xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Denemeler</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              Kaydedilmiş net geçmişi
            </h2>
          </div>
          <div className="space-y-4">
            {data.mockExams.length ? (
              data.mockExams.map((exam) => (
                <div key={exam.id} className="rounded-[28px] border border-[var(--border)] bg-white p-5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="font-semibold text-[var(--foreground)]">{exam.title}</p>
                      <p className="mt-1 text-sm text-[var(--muted)]">{exam.exam.name}</p>
                    </div>
                    <p className="text-2xl font-bold text-[var(--primary)]">{exam.totalNet.toFixed(2)} net</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-[28px] border border-dashed border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--muted)]">
                Henüz deneme kaydı eklenmedi.
              </div>
            )}
          </div>
        </Card>

        <Card className="space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Tekrar Önceliği</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              Geri dönmen gereken sorular
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[28px] bg-[var(--surface)] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Yanlışlar</p>
              <p className="mt-3 text-2xl font-bold text-[var(--foreground)]">{data.wrongQuestions.length}</p>
            </div>
            <div className="rounded-[28px] bg-[var(--surface)] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Daha Sonra</p>
              <p className="mt-3 text-2xl font-bold text-[var(--foreground)]">{data.laterQuestions.length}</p>
            </div>
          </div>

          <div className="space-y-3">
            {[...data.wrongQuestions.slice(0, 2), ...data.laterQuestions.slice(0, 2)].map((item) => (
              <div key={item.id} className="rounded-[24px] border border-[var(--border)] bg-white p-4">
                <p className="font-semibold text-[var(--foreground)]">
                  {item.question.pdf.title} · Soru {item.question.number}
                </p>
                <p className="mt-1 text-sm text-[var(--muted)]">{item.question.topic.name}</p>
              </div>
            ))}
            {!data.wrongQuestions.length && !data.laterQuestions.length ? (
              <div className="rounded-[24px] border border-dashed border-[var(--border)] bg-[var(--surface)] p-5 text-sm text-[var(--muted)]">
                Şu an tekrar listene eklenmiş soru yok.
              </div>
            ) : null}
          </div>
        </Card>
      </section>
    </StudentShell>
  );
}
