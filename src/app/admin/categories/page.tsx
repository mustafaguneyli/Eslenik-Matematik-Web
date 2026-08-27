import { AdminShell } from "@/components/layout/admin-shell";
import { SubmitButton } from "@/components/forms/submit-button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { createCategoryAction } from "@/lib/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function AdminCategoriesPage() {
  const user = await requireAdmin();
  const [exams, subjects, topics] = await Promise.all([db.exam.findMany(), db.subject.findMany(), db.topic.findMany()]);

  return (
    <AdminShell
      user={user}
      title="Kategori ve Konular"
      description="Sınav, ders, konu ve alt konu ağacını kod yazmadan düzenle."
    >
      <section className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <Card className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Yeni Kategori</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              Müfredat ağacına ekle
            </h2>
          </div>

          <form action={createCategoryAction} className="grid gap-4">
            <Select name="level">
              <option value="subject">Ders</option>
              <option value="topic">Konu</option>
              <option value="subtopic">Alt konu</option>
            </Select>
            <Input name="name" placeholder="Kategori adı" />
            <Select name="examId">
              <option value="">Sınav seç</option>
              {exams.map((exam) => <option key={exam.id} value={exam.id}>{exam.name}</option>)}
            </Select>
            <Select name="subjectId">
              <option value="">Ders seç</option>
              {subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}
            </Select>
            <Select name="topicId">
              <option value="">Konu seç</option>
              {topics.map((topic) => <option key={topic.id} value={topic.id}>{topic.name}</option>)}
            </Select>
            <SubmitButton label="Kategori Oluştur" />
          </form>
        </Card>

        <Card className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Müfredat Ağacı</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              Tüm kategoriler
            </h2>
          </div>

          <div className="space-y-5">
            {exams.map((exam) => (
              <div key={exam.id} className="rounded-[28px] border border-[var(--border)] bg-white p-5">
                <p className="font-semibold text-[var(--foreground)]">{exam.name}</p>
                <div className="mt-4 space-y-3">
                  {subjects.filter((subject) => subject.examId === exam.id).map((subject) => (
                    <div key={subject.id}>
                      <p className="text-sm font-medium text-[var(--foreground)]">{subject.name}</p>
                      <p className="text-xs text-[var(--muted)]">
                        {topics.filter((topic) => topic.subjectId === subject.id).map((topic) => topic.name).join(", ") || "Konu yok"}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </AdminShell>
  );
}
