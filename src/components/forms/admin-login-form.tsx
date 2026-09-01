"use client";

import { AlertCircle, X } from "lucide-react";
import { useActionState, useEffect, useState } from "react";

import { SubmitButton } from "@/components/forms/submit-button";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { adminLoginAction, type AdminLoginState } from "@/lib/actions/auth";

const initialState: AdminLoginState = {};

export function AdminLoginForm({
  nextPath,
  hasNonAdminSession,
}: {
  nextPath: string;
  hasNonAdminSession: boolean;
}) {
  const [state, formAction] = useActionState(adminLoginAction, initialState);
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    if (state.error) {
      setShowError(true);
    }
  }, [state.error]);

  return (
    <>
      {showError && state.error ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
          <button
            type="button"
            aria-label="Kapat"
            className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
            onClick={() => setShowError(false)}
          />
          <div className="relative w-full max-w-sm rounded-[28px] border border-[var(--border)] bg-[var(--card)] p-6 shadow-[var(--shadow)]">
            <button
              type="button"
              aria-label="Kapat"
              className="absolute right-4 top-4 rounded-full p-1.5 text-[var(--muted)] transition hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
              onClick={() => setShowError(false)}
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600">
              <AlertCircle className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold text-[var(--foreground)]">
              Giriş başarısız
            </h2>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{state.error}</p>
            <Button type="button" className="mt-6 w-full" onClick={() => setShowError(false)}>
              Tamam
            </Button>
          </div>
        </div>
      ) : null}

      <Card className="space-y-6">
        <div>
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--foreground)]">
            Yönetim Girişi
          </h1>
          <p className="mt-2 text-sm text-[var(--muted)]">Bu alan yalnızca yetkili yöneticiler içindir.</p>
          {hasNonAdminSession ? (
            <p className="mt-3 rounded-2xl bg-[var(--accent-soft)] px-4 py-3 text-sm text-[var(--foreground)]">
              Misafir veya öğrenci oturumun açık. Yönetici bilgilerinle giriş yaptığında oturum admin hesabına geçer.
            </p>
          ) : null}
        </div>

        <form action={formAction} className="space-y-4">
          <input type="hidden" name="next" value={nextPath} />
          <label className="block space-y-2 text-sm font-medium text-[var(--foreground)]">
            <span>E-posta</span>
            <Input name="email" type="email" placeholder="yonetici@ornek.com" required />
          </label>
          <label className="block space-y-2 text-sm font-medium text-[var(--foreground)]">
            <span>Şifre</span>
            <Input name="password" type="password" placeholder="Şifreniz" required minLength={6} />
          </label>
          <SubmitButton label="Panele Gir" className="w-full" pendingLabel="Doğrulanıyor..." />
        </form>
      </Card>
    </>
  );
}
