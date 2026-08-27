import Link from "next/link";
import { notFound } from "next/navigation";

import { StudentShell } from "@/components/layout/student-shell";
import { PDFViewer } from "@/components/pdf/pdf-viewer";
import { Button } from "@/components/ui/button";
import { requireUser } from "@/lib/auth";
import { getPdfDetail } from "@/lib/queries";
import { getYoutubeEmbedUrl } from "@/lib/youtube";

export default async function PdfViewerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await requireUser();
  const pdf = await getPdfDetail(slug, user.id);

  if (!pdf || !pdf.pdfPath) notFound();

  const videoUrl = getYoutubeEmbedUrl(pdf.youtubeUrl ?? pdf.videos[0]?.url);

  return (
    <StudentShell
      user={user}
      variant="focused"
      title={`${pdf.title} · PDF Görüntüleyici`}
      description="PDF’yi site içinde görüntüle, sayfa değiştir, yakınlaştır ve istersen tam ekrana geç."
      actions={
        <>
          <Link href={`/pdfs/${pdf.slug}`}>
            <Button variant="secondary">Detaya Dön</Button>
          </Link>
          {videoUrl ? (
            <Link href={`/pdfs/${pdf.slug}#video`}>
              <Button variant="ghost">Çözümü İzle</Button>
            </Link>
          ) : null}
          <Link href={`/question-mode/${pdf.slug}`}>
            <Button>Çözmeye Başla</Button>
          </Link>
        </>
      }
    >
      <PDFViewer fileUrl={pdf.pdfPath} />
    </StudentShell>
  );
}
