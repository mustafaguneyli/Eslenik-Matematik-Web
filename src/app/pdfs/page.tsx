import { SlidersHorizontal } from "lucide-react";

import { StudyResourceCard } from "@/components/study/resource-card";
import { StudentShell } from "@/components/layout/student-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { requireUser } from "@/lib/auth";
import { getPdfLibrary } from "@/lib/queries";

export default async function PdfListPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const user = await requireUser();
  const examType = user.profile?.examType ?? "TYT";
  const selectedExam = typeof params.exam === "string" && params.exam ? params.exam : examType;

  const pdfs = await getPdfLibrary({
    exam: selectedExam,
    difficulty: typeof params.difficulty === "string" ? params.difficulty : undefined,
    topic: typeof params.topic === "string" ? params.topic : undefined,
    search: typeof params.q === "string" ? params.q : undefined,
    userId: user.id,
  });

  return (
    <StudentShell
      user={user}
      variant="compact"
      eyebrow="Kaynaklar"
      searchAction="/pdfs"
      title="PDF Kütüphanesi"
      description="Seçili sınavına uygun setleri filtrele, ilerlemeni takip et ve kaldığın yerden devam et."
    >
      <Card className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Filtreler</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              {selectedExam} kaynak setleri
            </h2>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
              {pdfs.length} set listeleniyor · konu, zorluk ve arama ile daraltabilirsin.
            </p>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--surface)] text-[var(--primary)]">
            <SlidersHorizontal className="h-4 w-4" />
          </div>
        </div>

        <form className="grid gap-3 md:grid-cols-4">
          <Input
            name="q"
            placeholder="Örnek: türev, problemler"
            defaultValue={typeof params.q === "string" ? params.q : ""}
          />
          <Select name="exam" defaultValue={selectedExam}>
            <option value="LGS">LGS</option>
            <option value="TYT">TYT</option>
            <option value="AYT">AYT</option>
          </Select>
          <Select name="difficulty" defaultValue={typeof params.difficulty === "string" ? params.difficulty : ""}>
            <option value="">Tüm zorluklar</option>
            <option value="EASY">Kolay</option>
            <option value="MEDIUM">Orta</option>
            <option value="HARD">Zor</option>
          </Select>
          <Button type="submit" className="w-full">
            Sonuçları Göster
          </Button>
        </form>
      </Card>

      <div className="grid w-full gap-6 xl:grid-cols-2">
        {pdfs.length ? (
          pdfs.map((pdf) => (
            <StudyResourceCard
              key={pdf.id}
              title={pdf.title}
              description={pdf.description}
              examLabel={pdf.exam.name}
              subjectLabel={pdf.subject.name}
              topicLabel={pdf.topic.name}
              subTopicLabel={pdf.subTopic?.name}
              difficulty={pdf.difficulty}
              questionCount={pdf.questionCount}
              viewCount={pdf.viewCount}
              commentCount={pdf.comments.length}
              progressValue={
                pdf.progress[0] ? (pdf.progress[0].completedQuestions / Math.max(1, pdf.questionCount)) * 100 : undefined
              }
              hasVideo={pdf.videos.length > 0}
              coverImage={pdf.coverImage}
              detailHref={`/pdfs/${pdf.slug}`}
              viewerHref={`/pdfs/${pdf.slug}/viewer`}
              orientation="horizontal"
            />
          ))
        ) : (
          <Card className="xl:col-span-2">
            <p className="text-sm leading-7 text-[var(--muted)]">
              Bu sınav ve filtrelerle eşleşen PDF bulunamadı. Sınav seçimini veya aramayı değiştirmeyi dene.
            </p>
          </Card>
        )}
      </div>
    </StudentShell>
  );
}
