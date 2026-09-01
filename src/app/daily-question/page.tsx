import { DailyQuestionCard } from "@/components/daily-question/daily-question-card";
import { StudentShell } from "@/components/layout/student-shell";
import { Card } from "@/components/ui/card";
import { requireUser } from "@/lib/auth";
import { getDailyQuestion } from "@/lib/queries";

export default async function DailyQuestionPage() {
  const user = await requireUser();
  const examType = user.profile?.examType ?? "TYT";
  const data = await getDailyQuestion(examType, user.id);

  return (
    <StudentShell
      user={user}
      variant="compact"
      eyebrow="Günün Sorusu"
      title="Günün Sorusu"
      description="Cevabını vermeden sonuçları görmezsin; cevap sonrasında topluluk dağılımı ve çözüm alanı açılır."
    >
      {data ? (
        <DailyQuestionCard question={data.question} optionStats={data.optionStats} myAnswer={data.myAnswer} />
      ) : (
        <Card>
          <p className="text-sm leading-7 text-[var(--muted)]">Bugün için aktif soru bulunmuyor.</p>
        </Card>
      )}
    </StudentShell>
  );
}
