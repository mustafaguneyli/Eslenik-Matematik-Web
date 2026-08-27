import { AdminShell } from "@/components/layout/admin-shell";
import { SubmitButton } from "@/components/forms/submit-button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { createDailyQuestionAction } from "@/lib/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function AdminDailyQuestionPage() {
  const user = await requireAdmin();
  const [exams, dailyQuestions] = await Promise.all([
    db.exam.findMany(),
    db.dailyQuestion.findMany({ include: { exam: true }, orderBy: { publishedFor: "desc" } }),
  ]);

  return (
    <AdminShell
      user={user}
      title="Günün Sorusu"
      description="LGS, TYT ve AYT için ayrı günlük sorular yayınla ve doğru seçenekleri takip et."
    >
      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <Card className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Yeni Günlük Soru</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              Günlük içerik yayınla
            </h2>
          </div>

          <form action={createDailyQuestionAction} className="grid gap-4">
            <Select name="examId">{exams.map((exam) => <option key={exam.id} value={exam.id}>{exam.name}</option>)}</Select>
            <Textarea name="questionText" placeholder="Soru metni" />
            <Input name="latex" placeholder="LaTeX (opsiyonel)" />
            <Input name="optionA" placeholder="A seçeneği" />
            <Input name="optionB" placeholder="B seçeneği" />
            <Input name="optionC" placeholder="C seçeneği" />
            <Input name="optionD" placeholder="D seçeneği" />
            <Input name="optionE" placeholder="E seçeneği" />
            <Select name="correctOption">
              <option value="A">A</option>
              <option value="B">B</option>
              <option value="C">C</option>
              <option value="D">D</option>
              <option value="E">E</option>
            </Select>
            <Input name="videoUrl" placeholder="YouTube URL" />
            <Input name="publishedFor" type="datetime-local" />
            <SubmitButton label="Günün Sorusunu Yayınla" />
          </form>
        </Card>

        <Card className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Yayın Geçmişi</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              Önceki günlük sorular
            </h2>
          </div>

          <div className="space-y-4">
            {dailyQuestions.map((item) => (
              <div key={item.id} className="rounded-[28px] border border-[var(--border)] bg-white p-5">
                <p className="font-semibold text-[var(--foreground)]">{item.exam.name}</p>
                <p className="mt-2 text-sm text-[var(--foreground)]">{item.questionText}</p>
                <p className="mt-3 text-xs uppercase tracking-[0.18em] text-[var(--primary)]">Doğru cevap: {item.correctOption}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </AdminShell>
  );
}
