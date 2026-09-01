import { AdminShell } from "@/components/layout/admin-shell";
import { SubmitButton } from "@/components/forms/submit-button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { createPdfAction } from "@/lib/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function AdminPdfsPage() {
  const user = await requireAdmin();
  const [pdfs, exams, subjects, topics, subTopics] = await Promise.all([
    db.pdfResource.findMany({
      include: { exam: true, subject: true, topic: true },
      orderBy: { createdAt: "desc" },
    }),
    db.exam.findMany(),
    db.subject.findMany(),
    db.topic.findMany(),
    db.subTopic.findMany(),
  ]);

  return (
    <AdminShell
      user={user}
      title="PDF Yönetimi"
      description="PDF setlerini yükle, yayın durumunu belirle ve konu hiyerarşisine bağla."
    >
      <section className="grid gap-6 xl:grid-cols-2">
        <Card className="space-y-4 p-4 sm:p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Yeni PDF</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              Kaynak ekle
            </h2>
          </div>

          <form action={createPdfAction} className="grid gap-4">
            <Input name="title" placeholder="PDF başlığı" />
            <Textarea name="description" placeholder="Kısa açıklama" />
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
            <Input name="questionCount" type="number" placeholder="Soru sayısı" />
            <Input name="youtubeUrl" placeholder="YouTube çözüm bağlantısı" />
            <Input name="answerKey" placeholder="1:B, 2:C..." />
            <Select name="status">
              <option value="DRAFT">Taslak</option>
              <option value="PUBLISHED">Yayında</option>
              <option value="HIDDEN">Gizli</option>
              <option value="SCHEDULED">Planlandı</option>
            </Select>
            <Input name="publishedAt" type="datetime-local" />
            <label className="space-y-2 text-sm font-medium text-[var(--foreground)]">
              <span>Kapak görseli</span>
              <Input name="coverImage" type="file" accept="image/*" />
            </label>
            <label className="space-y-2 text-sm font-medium text-[var(--foreground)]">
              <span>PDF dosyası</span>
              <Input name="pdfFile" type="file" accept="application/pdf" />
            </label>
            <label className="flex items-center gap-3 text-sm text-[var(--foreground)]">
              <input type="checkbox" name="downloadEnabled" /> İndirmeye izin ver
            </label>
            <SubmitButton label="PDF Oluştur" />
          </form>
        </Card>

        <Card className="space-y-4 p-4 sm:p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Mevcut Kaynaklar</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              Yayın ve taslak listesi
            </h2>
          </div>

          <div className="space-y-4">
            {pdfs.map((pdf) => (
              <div key={pdf.id} className="rounded-[28px] border border-[var(--border)] bg-white p-5">
                <p className="font-semibold text-[var(--foreground)]">{pdf.title}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {pdf.exam.name} · {pdf.subject.name} · {pdf.topic.name}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[var(--surface)] px-3 py-1 text-xs font-semibold text-[var(--primary)]">
                    {pdf.status}
                  </span>
                  <span className="rounded-full bg-[var(--surface)] px-3 py-1 text-xs font-semibold text-[var(--muted)]">
                    {pdf.questionCount} soru
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </AdminShell>
  );
}
