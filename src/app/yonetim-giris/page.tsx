import { adminLoginAction } from "@/lib/actions/auth";
import { SubmitButton } from "@/components/forms/submit-button";
import { Logo } from "@/components/common/logo";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const nextPath = typeof params.next === "string" ? params.next : "/yonetim";

  return (
    <div className="grid min-h-screen place-items-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="flex justify-center">
          <Logo />
        </div>
        <Card className="space-y-6">
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--foreground)]">
              Yönetim Girişi
            </h1>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Bu alan yalnızca yetkili yöneticiler içindir.
            </p>
          </div>
          <form action={adminLoginAction} className="space-y-4">
            <input type="hidden" name="next" value={nextPath} />
            <label className="block space-y-2 text-sm font-medium text-[var(--foreground)]">
              <span>E-posta</span>
              <Input name="email" type="email" placeholder="yonetici@ornek.com" />
            </label>
            <label className="block space-y-2 text-sm font-medium text-[var(--foreground)]">
              <span>Şifre</span>
              <Input name="password" type="password" placeholder="Şifreniz" />
            </label>
            <SubmitButton label="Panele Gir" className="w-full" pendingLabel="Doğrulanıyor..." />
          </form>
        </Card>
      </div>
    </div>
  );
}
