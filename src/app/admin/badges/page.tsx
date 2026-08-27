import { AdminShell } from "@/components/layout/admin-shell";
import { SubmitButton } from "@/components/forms/submit-button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createBadgeAction } from "@/lib/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function AdminBadgesPage() {
  const user = await requireAdmin();
  const badges = await db.badge.findMany({ orderBy: { name: "asc" } });

  return (
    <AdminShell
      user={user}
      title="Rozetler"
      description="Başarı rozetlerini oluştur ve motivasyon sistemini zenginleştir."
    >
      <section className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <Card className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Yeni Rozet</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              Kural tanımla
            </h2>
          </div>

          <form action={createBadgeAction} className="grid gap-4">
            <Input name="name" placeholder="Rozet adı" />
            <Input name="icon" placeholder="🏆" />
            <Input name="conditionType" placeholder="streak / solved / accuracy" />
            <Input name="conditionValue" type="number" placeholder="Hedef değer" />
            <Textarea name="description" placeholder="Rozet açıklaması" />
            <SubmitButton label="Rozet Oluştur" />
          </form>
        </Card>

        <Card className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Rozet Arşivi</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              Tanımlı rozetler
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {badges.map((badge) => (
              <div key={badge.id} className="rounded-[28px] border border-[var(--border)] bg-white p-5">
                <p className="text-2xl">{badge.icon}</p>
                <p className="mt-3 font-semibold text-[var(--foreground)]">{badge.name}</p>
                <p className="mt-2 text-sm text-[var(--muted)]">{badge.description}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>
    </AdminShell>
  );
}
