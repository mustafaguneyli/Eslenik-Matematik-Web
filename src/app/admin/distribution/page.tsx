import { AdminEmptyState } from "@/components/admin/admin-empty-state";
import { AdminField } from "@/components/admin/admin-field";
import { AdminSection } from "@/components/admin/admin-section";
import { AdminShell } from "@/components/layout/admin-shell";
import { SubmitButton } from "@/components/forms/submit-button";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { createDistributionAction, deleteDistributionAction } from "@/lib/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function AdminDistributionPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const user = await requireAdmin();
  const exams = await db.exam.findMany({ orderBy: { type: "asc" } });
  const selectedExamId =
    typeof params.examId === "string" && params.examId ? params.examId : exams[0]?.id ?? "";

  const [subjects, topics, distributions] = await Promise.all([
    db.subject.findMany({ where: { examId: selectedExamId }, orderBy: { name: "asc" } }),
    db.topic.findMany({
      where: { subject: { examId: selectedExamId } },
      include: { subject: true },
      orderBy: { name: "asc" },
    }),
    db.examDistribution.findMany({
      where: { examId: selectedExamId },
      include: { subject: true, topic: true },
      orderBy: [{ kind: "asc" }, { sortOrder: "asc" }, { label: "asc" }],
    }),
  ]);

  const sections = distributions.filter((item) => item.kind === "EXAM_SECTION");
  const topicRows = distributions.filter((item) => item.kind === "TOPIC");

  return (
    <AdminShell
      user={user}
      title="Soru Dağılımı Yönetimi"
      description="Sınav soru dağılımı ve konu dağılımı kayıtlarını sınav bazında tanımla."
    >
      <Card className="p-4 sm:p-6">
        <AdminSection eyebrow="Sınav filtresi" title="Hangi sınav için düzenliyorsun?">
          <form className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <AdminField label="Sınav">
              <Select name="examId" defaultValue={selectedExamId} className="w-full sm:max-w-sm">
                {exams.map((exam) => (
                  <option key={exam.id} value={exam.id}>
                    {exam.name}
                  </option>
                ))}
              </Select>
            </AdminField>
            <Button type="submit" className="w-full sm:w-auto">
              Sınavı Seç
            </Button>
          </form>
        </AdminSection>
      </Card>

      <section className="grid gap-6 xl:grid-cols-2">
        <Card className="space-y-5 p-4 sm:p-6">
          <AdminSection eyebrow="Sınav soru dağılımı" title="Ders / test bölümü ekle">
            <form action={createDistributionAction} className="grid gap-4 sm:grid-cols-2">
              <input type="hidden" name="kind" value="EXAM_SECTION" />
              <input type="hidden" name="examId" value={selectedExamId} />
              <AdminField label="Başlık" hint="Örn: Temel Matematik">
                <Input name="label" placeholder="Başlık" className="w-full" />
              </AdminField>
              <AdminField label="Soru sayısı">
                <Input name="questionCount" type="number" min={1} placeholder="30" className="w-full" />
              </AdminField>
              <AdminField label="Sıra">
                <Input name="sortOrder" type="number" defaultValue="0" className="w-full" />
              </AdminField>
              <AdminField label="Ders bağlantısı">
                <Select name="subjectId" className="w-full">
                  <option value="">Opsiyonel</option>
                  {subjects.map((subject) => (
                    <option key={subject.id} value={subject.id}>
                      {subject.name}
                    </option>
                  ))}
                </Select>
              </AdminField>
              <div className="sm:col-span-2">
                <SubmitButton label="Sınav Dağılımı Ekle" className="w-full sm:w-auto" />
              </div>
            </form>

            <div className="space-y-3">
              {sections.length ? (
                sections.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-3 rounded-[20px] border border-[var(--border)] bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-[var(--foreground)]">{item.label}</p>
                      <p className="text-sm text-[var(--muted)]">
                        {item.questionCount} soru{item.subject ? ` · ${item.subject.name}` : ""}
                      </p>
                    </div>
                    <form action={deleteDistributionAction}>
                      <input type="hidden" name="id" value={item.id} />
                      <Button type="submit" variant="ghost" className="w-full sm:w-auto">
                        Sil
                      </Button>
                    </form>
                  </div>
                ))
              ) : (
                <AdminEmptyState title="Bu sınav için sınav dağılımı kaydı yok." />
              )}
            </div>
          </AdminSection>
        </Card>

        <Card className="space-y-5 p-4 sm:p-6">
          <AdminSection eyebrow="Konu dağılımı" title="Konu bazlı soru ekle">
            <form action={createDistributionAction} className="grid gap-4 sm:grid-cols-2">
              <input type="hidden" name="kind" value="TOPIC" />
              <input type="hidden" name="examId" value={selectedExamId} />
              <AdminField label="Konu adı">
                <Input name="label" placeholder="Örn: Problemler" className="w-full" />
              </AdminField>
              <AdminField label="Soru sayısı">
                <Input name="questionCount" type="number" min={1} placeholder="12" className="w-full" />
              </AdminField>
              <AdminField label="Sıra">
                <Input name="sortOrder" type="number" defaultValue="0" className="w-full" />
              </AdminField>
              <AdminField label="Konu bağlantısı">
                <Select name="topicId" className="w-full">
                  <option value="">Opsiyonel</option>
                  {topics.map((topic) => (
                    <option key={topic.id} value={topic.id}>
                      {topic.subject.name} · {topic.name}
                    </option>
                  ))}
                </Select>
              </AdminField>
              <div className="sm:col-span-2">
                <SubmitButton label="Konu Dağılımı Ekle" className="w-full sm:w-auto" />
              </div>
            </form>

            <div className="space-y-3">
              {topicRows.length ? (
                topicRows.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-3 rounded-[20px] border border-[var(--border)] bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-[var(--foreground)]">{item.label}</p>
                      <p className="text-sm text-[var(--muted)]">
                        {item.questionCount} soru{item.topic ? ` · ${item.topic.name}` : ""}
                      </p>
                    </div>
                    <form action={deleteDistributionAction}>
                      <input type="hidden" name="id" value={item.id} />
                      <Button type="submit" variant="ghost" className="w-full sm:w-auto">
                        Sil
                      </Button>
                    </form>
                  </div>
                ))
              ) : (
                <AdminEmptyState title="Bu sınav için konu dağılımı kaydı yok." />
              )}
            </div>
          </AdminSection>
        </Card>
      </section>
    </AdminShell>
  );
}
