import Link from "next/link";

import { LeaderboardPanel } from "@/components/study/leaderboard-panel";
import { StudentShell } from "@/components/layout/student-shell";
import { Button } from "@/components/ui/button";
import { requireUser } from "@/lib/auth";
import { getLeaderboard } from "@/lib/queries";

export default async function LeaderboardPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const user = await requireUser();
  const examType = user.profile?.examType;
  const period = typeof params.period === "string" && params.period === "monthly" ? "monthly" : "weekly";
  const periodDays = period === "monthly" ? 30 : 7;
  const leaderboard = await getLeaderboard(examType, periodDays);

  return (
    <StudentShell
      user={user}
      variant="compact"
      eyebrow="Liderlik"
      title="Liderlik"
      description="Gerçek isim yerine rumuzlarla, çözülen soru sayısı ve başarı oranına göre anonim sıralamayı takip et."
    >
      <div className="flex flex-wrap gap-3">
        <Link href="/leaderboard?period=weekly">
          <Button variant={period === "weekly" ? "primary" : "secondary"}>Haftalık</Button>
        </Link>
        <Link href="/leaderboard?period=monthly">
          <Button variant={period === "monthly" ? "primary" : "secondary"}>Aylık</Button>
        </Link>
      </div>

      <LeaderboardPanel
        title={period === "monthly" ? "Aylık Liderlik" : "Haftalık Liderlik"}
        description="Sıralama sadece öğrenci rumuzlarıyla gösterilir. Kişisel bilgi paylaşılmaz."
        entries={leaderboard.slice(0, 10)}
        currentUserId={user.id}
        periodLabel={period === "monthly" ? "Son 30 Gün" : "Son 7 Gün"}
      />
    </StudentShell>
  );
}
