import { AdminLoginForm } from "@/components/forms/admin-login-form";
import { Logo } from "@/components/common/logo";
import { getCurrentUser, isAdminRole } from "@/lib/auth";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const nextPath = typeof params.next === "string" ? params.next : "/yonetim";
  const user = await getCurrentUser();
  const hasNonAdminSession = Boolean(user && !isAdminRole(user.role));

  return (
    <div className="grid min-h-screen place-items-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="flex justify-center">
          <Logo />
        </div>
        <AdminLoginForm nextPath={nextPath} hasNonAdminSession={hasNonAdminSession} />
      </div>
    </div>
  );
}
