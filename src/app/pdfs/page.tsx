import { BookOpenText } from "lucide-react";

import { StudyResourceCard } from "@/components/study/resource-card";
import { StudentShell } from "@/components/layout/student-shell";
import { Card } from "@/components/ui/card";
import { requireUser } from "@/lib/auth";
import { getPdfLibrary } from "@/lib/queries";

export default async function PdfListPage() {
  const user = await requireUser();
  const pdfs = await getPdfLibrary({ userId: user.id });

  return (
    <StudentShell
      user={user}
      title="PDF Kütüphanesi"
      description="Yeni eklenen setleri, çözüm durumu olan içerikleri ve kendi ilerleme yüzdelerini tek akışta gör."
    >
      <Card className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Kaynak Arşivi</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              Sınavına uygun PDF setleri
            </h2>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
              Her kartta konu, zorluk, soru sayısı, video çözüm bilgisi ve varsa kendi ilerlemen yer alır.
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface)] text-[var(--primary)]">
            <BookOpenText className="h-5 w-5" />
          </div>
        </div>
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
              progressValue={pdf.progress[0] ? (pdf.progress[0].completedQuestions / Math.max(1, pdf.questionCount)) * 100 : undefined}
              hasVideo={pdf.videos.length > 0}
              coverImage={pdf.coverImage}
              detailHref={`/pdfs/${pdf.slug}`}
              viewerHref={`/pdfs/${pdf.slug}/viewer`}
              questionHref={`/question-mode/${pdf.slug}`}
              orientation="horizontal"
            />
          ))
        ) : (
          <Card className="xl:col-span-2">
            <p className="text-sm leading-7 text-[var(--muted)]">Henüz yayınlanmış bir PDF bulunmuyor.</p>
          </Card>
        )}
      </div>
    </StudentShell>
  );
}
