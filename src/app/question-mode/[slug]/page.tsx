import Link from "next/link";
import { notFound } from "next/navigation";

import { StudentShell } from "@/components/layout/student-shell";
import { QuestionPlayer } from "@/components/question/question-player";
import { Button } from "@/components/ui/button";
import { requireUser } from "@/lib/auth";
import { getQuestionModeData } from "@/lib/queries";

export default async function QuestionModePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await requireUser();
  const data = await getQuestionModeData(slug, user.id);

  if (!data) notFound();

  return (
    <StudentShell
      user={user}
      variant="focused"
      title={data.pdf.title}
      description="Soruyu tek tek çöz, cevabını kontrol et ve açıklama ile video çözümü aynı akışta gör."
      actions={
        <>
          <Link href={`/pdfs/${data.pdf.slug}`}>
            <Button variant="secondary">PDF Detayı</Button>
          </Link>
          <Link href={`/pdfs/${data.pdf.slug}/viewer`}>
            <Button variant="ghost">PDF&apos;yi Aç</Button>
          </Link>
        </>
      }
    >
      <QuestionPlayer
        pdfSlug={data.pdf.slug}
        questions={data.pdf.questions.map((question) => ({
          id: question.id,
          number: question.number,
          content: question.content,
          latex: question.latex,
          difficulty: question.difficulty,
          correctOption: question.correctOption,
          explanation: question.explanation,
          videoUrl: question.videoUrl,
          options: question.options,
        }))}
      />
    </StudentShell>
  );
}
