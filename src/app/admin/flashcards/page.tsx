import { AdminShell } from "@/components/layout/admin-shell";
import { SubmitButton } from "@/components/forms/submit-button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { createFlashcardAction } from "@/lib/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function AdminFlashcardsPage() {
  const user = await requireAdmin();
  const [flashcards, exams, topics] = await Promise.all([
    db.flashcard.findMany({ include: { exam: true, topic: true }, orderBy: { createdAt: "desc" } }),
    db.exam.findMany(),
    db.topic.findMany(),
  ]);

  return (
    <AdminShell
      user={user}
      title="Formül Kartları"
      description="Formül tekrarlarını kategori, konu ve sınav tipine göre düzenle."
    >
      <section className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <Card className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Yeni Kart</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              Formül kartı ekle
            </h2>
          </div>

          <form action={createFlashcardAction} className="grid gap-4">
            <Input name="title" placeholder="Kart başlığı" />
            <Textarea name="front" placeholder="Ön yüz" />
            <Textarea name="back" placeholder="Arka yüz" />
            <Input name="category" placeholder="Kategori" />
            <Select name="examId">
              <option value="">Sınav yok</option>
              {exams.map((exam) => <option key={exam.id} value={exam.id}>{exam.name}</option>)}
            </Select>
            <Select name="topicId">
              <option value="">Konu yok</option>
              {topics.map((topic) => <option key={topic.id} value={topic.id}>{topic.name}</option>)}
            </Select>
            <SubmitButton label="Kart Oluştur" />
          </form>
        </Card>

        <Card className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Kart Arşivi</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              Son eklenen kartlar
            </h2>
          </div>

          <div className="space-y-4">
            {flashcards.map((card) => (
              <div key={card.id} className="rounded-[28px] border border-[var(--border)] bg-white p-5">
                <p className="font-semibold text-[var(--foreground)]">{card.title}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">{card.category} · {card.exam?.name ?? "Genel"}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </AdminShell>
  );
}
