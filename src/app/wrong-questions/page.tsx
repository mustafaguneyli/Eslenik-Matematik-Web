import Link from "next/link";

import { StudentShell } from "@/components/layout/student-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { requireUser } from "@/lib/auth";
import { getProgressData } from "@/lib/queries";

export default async function WrongQuestionsPage() {
  const user = await requireUser();
  const data = await getProgressData(user.id);

  return (
    <StudentShell
      user={user}
      variant="compact"
      eyebrow="Tekrar"
      title="Yanlış Sorularım"
      description="Yanlış yaptığın sorular otomatik arşivlenir; istediğin zaman tekrar çözebilirsin."
    >
      {data.wrongQuestions.length ? (
        <div className="grid w-full gap-6 md:grid-cols-2 xl:grid-cols-3">
          {data.wrongQuestions.map((item) => (
          <Card key={item.id} className="space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">{item.question.topic.name}</p>
              <h2 className="mt-2 font-semibold text-[var(--foreground)]">{item.question.content}</h2>
            </div>
            <div className="flex gap-3">
              <Button asChild>
                <Link href={`/pdfs/${item.question.pdf.slug}/viewer`}>PDF&apos;yi Aç</Link>
              </Button>
              <Button asChild variant="ghost">
                <Link href={`/pdfs/${item.question.pdf.slug}`}>PDF Detayı</Link>
              </Button>
            </div>
          </Card>
        ))}
        </div>
      ) : (
        <Card>
          <p className="text-sm leading-7 text-[var(--muted)]">Henüz yanlış soru arşivin yok. Çözdükçe burada birikecek.</p>
        </Card>
      )}
    </StudentShell>
  );
}
