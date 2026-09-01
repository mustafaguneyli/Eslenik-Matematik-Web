import Link from "next/link";

import { StudentShell } from "@/components/layout/student-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { requireUser } from "@/lib/auth";
import { getFavoritesData } from "@/lib/queries";

export default async function FavoritesPage() {
  const user = await requireUser();
  const favorites = await getFavoritesData(user.id);

  return (
    <StudentShell
      user={user}
      variant="compact"
      eyebrow="Profil"
      title="Favorilerim"
      description="PDF, soru ve formül kartı favorilerini tek listede tut."
    >
      {favorites.length ? (
        <div className="grid w-full gap-6 md:grid-cols-2 xl:grid-cols-3">
          {favorites.map((favorite) => (
          <Card key={favorite.id} className="space-y-3">
            {favorite.pdf ? (
              <>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">PDF</p>
                <h2 className="font-semibold text-[var(--foreground)]">{favorite.pdf.title}</h2>
                <Link href={`/pdfs/${favorite.pdf.slug}`}>
                  <Button>PDF Detayına Git</Button>
                </Link>
              </>
            ) : null}
            {favorite.question ? (
              <>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Soru</p>
                <h2 className="font-semibold text-[var(--foreground)]">{favorite.question.content}</h2>
                <Link href={`/pdfs/${favorite.question.pdf.slug}`}>
                  <Button>PDF Detayına Git</Button>
                </Link>
              </>
            ) : null}
            {favorite.flashcard ? (
              <>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Formül Kartı</p>
                <h2 className="font-semibold text-[var(--foreground)]">{favorite.flashcard.title}</h2>
                <Link href="/flashcards">
                  <Button>Flashcards Sayfası</Button>
                </Link>
              </>
            ) : null}
          </Card>
        ))}
        </div>
      ) : (
        <Card>
          <p className="text-sm leading-7 text-[var(--muted)]">Henüz favori eklemedin. PDF ve formül kartlarından favorilere ekleyebilirsin.</p>
        </Card>
      )}
    </StudentShell>
  );
}
