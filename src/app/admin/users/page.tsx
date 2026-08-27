import { AdminShell } from "@/components/layout/admin-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toggleUserStateAction } from "@/lib/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function AdminUsersPage() {
  const user = await requireAdmin();
  const users = await db.user.findMany({
    include: { profile: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <AdminShell
      user={user}
      title="Kullanıcılar"
      description="Öğrencileri görüntüle, aktif durumlarını güncelle ve gerekirse erişimlerini sınırla."
    >
      <Card className="space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Kullanıcı Listesi</p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
            Son oluşturulan hesaplar
          </h2>
        </div>

        <div className="space-y-4">
          {users.map((item) => (
            <div key={item.id} className="flex flex-col gap-4 rounded-[28px] border border-[var(--border)] bg-white p-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-semibold text-[var(--foreground)]">{item.profile?.displayName ?? item.email}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {item.email} · {item.profile?.examType ?? "—"} · {item.role}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <form action={toggleUserStateAction.bind(null, { userId: item.id, mode: "active" })}>
                  <Button variant="ghost">{item.isActive ? "Pasife Al" : "Aktifleştir"}</Button>
                </form>
                <form action={toggleUserStateAction.bind(null, { userId: item.id, mode: "banned" })}>
                  <Button variant="danger">{item.isBanned ? "Yasağı Kaldır" : "Yasakla"}</Button>
                </form>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </AdminShell>
  );
}
