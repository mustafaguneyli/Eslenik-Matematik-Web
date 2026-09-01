import { FlashcardGrid } from "@/components/flashcards/flashcard-grid";
import { StudentShell } from "@/components/layout/student-shell";
import { Card } from "@/components/ui/card";
import { requireUser } from "@/lib/auth";
import { getFlashcards } from "@/lib/queries";

export default async function FlashcardsPage() {
  const user = await requireUser();
  const examType = user.profile?.examType;
  const cards = await getFlashcards(user.id, examType);

  return (
    <StudentShell
      user={user}
      variant="compact"
      eyebrow="Formül Kartları"
      title="Formül Kartları"
      description="Trigonometri, türev, integral ve temel tekrar başlıklarını dokunarak çevir, favorilerine ekle."
    >
      {cards.length ? (
        <FlashcardGrid
          cards={cards.map((card) => ({
            id: card.id,
            title: card.title,
            front: card.front,
            back: card.back,
            category: card.category,
            isFavorite: card.isFavorite,
          }))}
        />
      ) : (
        <Card>
          <p className="text-sm leading-7 text-[var(--muted)]">Şu an gösterilecek formül kartı bulunmuyor.</p>
        </Card>
      )}
    </StudentShell>
  );
}
