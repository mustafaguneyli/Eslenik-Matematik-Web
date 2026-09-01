import { AdminEmptyState } from "@/components/admin/admin-empty-state";
import { AdminSection } from "@/components/admin/admin-section";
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
      <Card className="space-y-5 p-4 sm:p-6">
        <AdminSection eyebrow="Kullanıcı Listesi" title="Son oluşturulan hesaplar" />

        {users.length ? (
          <>
            <div className="hidden overflow-x-auto rounded-[20px] border border-[var(--border)] lg:block">
              <table className="min-w-full text-left text-sm">
                <thead className="bg-[var(--surface)] text-xs uppercase tracking-[0.16em] text-[var(--muted)]">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Kullanıcı</th>
                    <th className="px-4 py-3 font-semibold">E-posta</th>
                    <th className="px-4 py-3 font-semibold">Sınav</th>
                    <th className="px-4 py-3 font-semibold">Rol</th>
                    <th className="px-4 py-3 font-semibold">Durum</th>
                    <th className="px-4 py-3 font-semibold">İşlem</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((item) => (
                    <tr key={item.id} className="border-t border-[var(--border)] bg-white">
                      <td className="px-4 py-3 font-medium">{item.profile?.displayName ?? "—"}</td>
                      <td className="px-4 py-3 text-[var(--muted)]">{item.email}</td>
                      <td className="px-4 py-3">{item.profile?.examType ?? "—"}</td>
                      <td className="px-4 py-3">{item.role}</td>
                      <td className="px-4 py-3">
                        <span className="rounded-full bg-[var(--surface)] px-2.5 py-1 text-xs font-semibold">
                          {item.isBanned ? "Yasaklı" : item.isActive ? "Aktif" : "Pasif"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-2">
                          <form action={toggleUserStateAction.bind(null, { userId: item.id, mode: "active" })}>
                            <Button variant="ghost" size="sm">
                              {item.isActive ? "Pasife Al" : "Aktifleştir"}
                            </Button>
                          </form>
                          <form action={toggleUserStateAction.bind(null, { userId: item.id, mode: "banned" })}>
                            <Button variant="danger" size="sm">
                              {item.isBanned ? "Yasağı Kaldır" : "Yasakla"}
                            </Button>
                          </form>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-3 lg:hidden">
              {users.map((item) => (
                <div key={item.id} className="rounded-[20px] border border-[var(--border)] bg-white p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold text-[var(--foreground)]">{item.profile?.displayName ?? item.email}</p>
                      <p className="mt-1 text-sm text-[var(--muted)]">{item.email}</p>
                    </div>
                    <span className="rounded-full bg-[var(--surface)] px-2.5 py-1 text-xs font-semibold">
                      {item.isBanned ? "Yasaklı" : item.isActive ? "Aktif" : "Pasif"}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[var(--muted)]">
                    {item.profile?.examType ?? "—"} · {item.role}
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <form action={toggleUserStateAction.bind(null, { userId: item.id, mode: "active" })}>
                      <Button variant="ghost" className="w-full" size="sm">
                        {item.isActive ? "Pasife Al" : "Aktifleştir"}
                      </Button>
                    </form>
                    <form action={toggleUserStateAction.bind(null, { userId: item.id, mode: "banned" })}>
                      <Button variant="danger" className="w-full" size="sm">
                        {item.isBanned ? "Yasağı Kaldır" : "Yasakla"}
                      </Button>
                    </form>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <AdminEmptyState title="Henüz kullanıcı kaydı yok." />
        )}
      </Card>
    </AdminShell>
  );
}
