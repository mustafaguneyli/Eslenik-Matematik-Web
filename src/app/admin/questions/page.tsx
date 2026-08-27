import { AdminShell } from "@/components/layout/admin-shell";
import { SubmitButton } from "@/components/forms/submit-button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { createQuestionAction } from "@/lib/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function AdminQuestionsPage() {
  const user = await requireAdmin();
  const [questions, pdfs, exams, subjects, topics, subTopics] = await Promise.all([
    db.question.findMany({ include: { pdf: true, topic: true }, orderBy: { createdAt: "desc" } }),
    db.pdfResource.findMany(),
    db.exam.findMany(),
    db.subject.findMany(),
    db.topic.findMany(),
    db.subTopic.findMany(),
  ]);

  return (
    <AdminShell
      user={user}
      title="Soru Yönetimi"
      description="PDF'lere bağlı soru kartlarını, seçeneklerini ve çözüm açıklamalarını yönet."
    >
      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <Card className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Yeni Soru</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              Soru kartı oluştur
            </h2>
          </div>

          <form action={createQuestionAction} className="grid gap-4">
            <Select name="pdfId">{pdfs.map((pdf) => <option key={pdf.id} value={pdf.id}>{pdf.title}</option>)}</Select>
            <Input name="number" type="number" placeholder="Soru numarası" />
            <Textarea name="content" placeholder="Soru metni" />
            <Input name="latex" placeholder="LaTeX (opsiyonel)" />
            <Select name="examId">{exams.map((exam) => <option key={exam.id} value={exam.id}>{exam.name}</option>)}</Select>
            <Select name="subjectId">{subjects.map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}</Select>
            <Select name="topicId">{topics.map((topic) => <option key={topic.id} value={topic.id}>{topic.name}</option>)}</Select>
            <Select name="subTopicId">
              <option value="">Alt konu yok</option>
              {subTopics.map((subTopic) => <option key={subTopic.id} value={subTopic.id}>{subTopic.name}</option>)}
            </Select>
            <Select name="difficulty">
              <option value="EASY">Kolay</option>
              <option value="MEDIUM">Orta</option>
              <option value="HARD">Zor</option>
            </Select>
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
            <Textarea name="explanation" placeholder="Açıklama" />
            <Input name="videoUrl" placeholder="YouTube çözüm URL'si" />
            <SubmitButton label="Soruyu Kaydet" />
          </form>
        </Card>

        <Card className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Soru Arşivi</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              Son eklenen sorular
            </h2>
          </div>

          <div className="space-y-4">
            {questions.map((question) => (
              <div key={question.id} className="rounded-[28px] border border-[var(--border)] bg-white p-5">
                <p className="font-semibold text-[var(--foreground)]">
                  {question.pdf.title} · Soru {question.number}
                </p>
                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{question.content}</p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
                  {question.topic.name}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </AdminShell>
  );
}
