import { saveMockExamAction } from "@/lib/actions/student";
import { requireUser } from "@/lib/auth";
import { StudentShell } from "@/components/layout/student-shell";
import { SubmitButton } from "@/components/forms/submit-button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { db } from "@/lib/db";
import { getProgressData } from "@/lib/queries";

export default async function MockExamsPage() {
  const user = await requireUser();
  const exams = await db.exam.findMany();
  const data = await getProgressData(user.id);

  return (
    <StudentShell
      user={user}
      variant="compact"
      eyebrow="Deneme"
      title="Deneme Takibi"
      description="Yaptığın denemeleri kaydet, toplam netini zaman içinde takip et."
    >
      <section className="grid w-full gap-6 lg:grid-cols-2 2xl:grid-cols-[0.9fr_1.1fr]">
        <Card className="space-y-4">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">Yeni Deneme</h2>
          <form action={saveMockExamAction} className="grid gap-4">
            <Input name="title" placeholder="TYT Deneme #14" />
            <Select name="examId" defaultValue={exams.find((exam) => exam.type === (user.profile?.examType ?? "TYT"))?.id}>
              {exams.map((exam) => (
                <option key={exam.id} value={exam.id}>{exam.name}</option>
              ))}
            </Select>
            <Input name="mathematicsNet" type="number" step="0.25" placeholder="Matematik Net" />
            <Input name="turkishNet" type="number" step="0.25" placeholder="Türkçe Net" />
            <Input name="socialNet" type="number" step="0.25" placeholder="Sosyal Net" />
            <Input name="scienceNet" type="number" step="0.25" placeholder="Fen Net" />
            <SubmitButton label="Denemeyi Kaydet" />
          </form>
        </Card>
        <Card className="space-y-4">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">Son Denemeler</h2>
          <div className="space-y-4">
            {data.mockExams.length ? (
              data.mockExams.map((exam) => (
                <div key={exam.id} className="rounded-[24px] border border-[var(--border)] bg-white p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-[var(--foreground)]">{exam.title}</p>
                      <p className="text-sm text-[var(--muted)]">{new Intl.DateTimeFormat("tr-TR", { dateStyle: "medium" }).format(exam.createdAt)}</p>
                    </div>
                    <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--primary)]">{exam.totalNet.toFixed(2)} Net</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm leading-7 text-[var(--muted)]">Henüz kayıtlı deneme yok. Soldaki formdan ilk denemeni ekleyebilirsin.</p>
            )}
          </div>
        </Card>
      </section>
    </StudentShell>
  );
}
