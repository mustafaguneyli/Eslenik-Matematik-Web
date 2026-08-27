import { AdminShell } from "@/components/layout/admin-shell";
import { Card } from "@/components/ui/card";
import { requireAdmin } from "@/lib/auth";

export default async function AdminSettingsPage() {
  const user = await requireAdmin();

  return (
    <AdminShell
      user={user}
      title="Ayarlar"
      description="Yönetim erişimi, altyapı hazırlığı ve operasyon notları bu ekranda toplanır."
    >
      <section className="grid gap-6 xl:grid-cols-3">
        <Card className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Yönetim Erişimi</p>
          <p className="text-sm leading-7 text-[var(--foreground)]">
            Yönetim girişi öğrenci arayüzünde görünmez ve yalnızca <code>/yonetim-giris</code> adresinden açılır.
          </p>
        </Card>

        <Card className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Rol Kontrolü</p>
          <p className="text-sm leading-7 text-[var(--foreground)]">
            Yetki doğrulaması oturum denetimi ve rol bazlı koruma ile yapılır.
          </p>
        </Card>

        <Card className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Altyapı Hazırlığı</p>
          <p className="text-sm leading-7 text-[var(--foreground)]">
            Proje, Prisma veri katmanını korurken Firebase bağlantısına hazır durumda tutulmuştur. Gerçek proje kimlik
            bilgilerini ortam değişkenlerinden tanımlayabilirsin.
          </p>
        </Card>
      </section>
    </AdminShell>
  );
}
