import { Award, Mail, UserRound } from "lucide-react";

import { StreakSummaryCard } from "@/components/study/streak-summary-card";
import { StudentShell } from "@/components/layout/student-shell";
import { Card } from "@/components/ui/card";
import { requireUser } from "@/lib/auth";
import { getProgressData } from "@/lib/queries";

export default async function ProfilePage() {
  const user = await requireUser();
  const data = await getProgressData(user.id);
  const successRate = Math.round(((user.profile?.totalCorrect ?? 0) / Math.max(1, user.profile?.totalSolved ?? 1)) * 100);

  return (
    <StudentShell
      user={user}
      variant="compact"
      eyebrow="Profil"
      title="Profil"
      description="Rumuzun, sınav tipin, çalışma serin ve rozetlerin tek sayfada toplu dursun."
    >
      <section className="grid w-full gap-6 lg:grid-cols-2 2xl:grid-cols-[0.8fr_1.2fr]">
        <Card className="space-y-5">
          <div className="flex h-20 w-20 items-center justify-center rounded-[30px] bg-[var(--primary-soft)] text-3xl font-bold text-[var(--primary)]">
            {user.profile?.displayName?.[0] ?? user.profile?.username?.[0] ?? "M"}
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--foreground)]">
              {user.profile?.displayName ?? user.profile?.username}
            </h2>
            <p className="mt-2 flex items-center gap-2 text-sm text-[var(--muted)]">
              <Mail className="h-4 w-4" />
              {user.email}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[28px] bg-[var(--surface)] p-4">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                <UserRound className="h-3.5 w-3.5" />
                Sınav
              </p>
              <p className="mt-3 text-2xl font-bold text-[var(--foreground)]">{user.profile?.examType}</p>
            </div>
            <div className="rounded-[28px] bg-[var(--surface)] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Başarı</p>
              <p className="mt-3 text-2xl font-bold text-[var(--foreground)]">%{successRate}</p>
            </div>
            <div className="rounded-[28px] bg-[var(--surface)] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Toplam Soru</p>
              <p className="mt-3 text-2xl font-bold text-[var(--foreground)]">{user.profile?.totalSolved ?? 0}</p>
            </div>
            <div className="rounded-[28px] bg-[var(--surface)] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">Video İzleme</p>
              <p className="mt-3 text-2xl font-bold text-[var(--foreground)]">{user.profile?.totalVideoViews ?? 0}</p>
            </div>
          </div>
        </Card>

        <StreakSummaryCard
          currentStreak={user.profile?.streakCurrent ?? 0}
          bestStreak={user.profile?.streakBest ?? 0}
          totalStudyDays={data.streakDaysTotal}
          totalStudyMinutes={user.profile?.totalStudyMinutes ?? 0}
          targetDailyQuestions={user.profile?.targetDailyQuestions ?? 30}
          recentDates={data.streakDays.map((item) => item.date)}
        />
      </section>

      <section className="grid gap-6">
        <Card className="space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Rozetler</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">Kazandığın başarı işaretleri</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {data.badges.length ? (
              data.badges.map((badge) => (
                <div key={badge.id} className="rounded-[28px] border border-[var(--border)] bg-white p-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface)] text-xl">
                    {badge.badge.icon || <Award className="h-5 w-5 text-[var(--primary)]" />}
                  </div>
                  <p className="mt-4 font-semibold text-[var(--foreground)]">{badge.badge.name}</p>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{badge.badge.description}</p>
                </div>
              ))
            ) : (
              <div className="rounded-[28px] border border-dashed border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--muted)] md:col-span-2 xl:col-span-3">
                Henüz rozet kazanılmadı. Çözdükçe ve serini sürdürdükçe burada görünmeye başlayacak.
              </div>
            )}
          </div>
        </Card>
      </section>
    </StudentShell>
  );
}
