import { AdminShell } from "@/components/layout/admin-shell";
import { SubmitButton } from "@/components/forms/submit-button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createLearningOutcomeAction } from "@/lib/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function AdminOutcomesPage() {
  const user = await requireAdmin();
  const outcomes = await db.learningOutcome.findMany({ orderBy: { code: "asc" } });

  return (
    <AdminShell
      user={user}
      title="Kazanım Yönetimi"
      description="Müfredat kazanımlarını oluştur, etiketle ve soru/PDF eşleşmeleri için hazır tut."
    >
      <section className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <Card className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Yeni Kazanım</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              Kod ve başlık tanımla
            </h2>
          </div>

          <form action={createLearningOutcomeAction} className="grid gap-4">
            <Input name="code" placeholder="MEB-TYT-PROB-01" />
            <Input name="title" placeholder="Kazanım başlığı" />
            <Textarea name="description" placeholder="Açıklama" />
            <SubmitButton label="Kazanımı Kaydet" />
          </form>
        </Card>

        <Card className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Kazanım Listesi</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              Tanımlı maddeler
            </h2>
          </div>

          <div className="space-y-4">
            {outcomes.map((outcome) => (
              <div key={outcome.id} className="rounded-[28px] border border-[var(--border)] bg-white p-5">
                <p className="font-semibold text-[var(--foreground)]">{outcome.code}</p>
                <p className="mt-1 text-sm text-[var(--foreground)]">{outcome.title}</p>
                {outcome.description ? <p className="mt-2 text-sm text-[var(--muted)]">{outcome.description}</p> : null}
              </div>
            ))}
          </div>
        </Card>
      </section>
    </AdminShell>
  );
}
