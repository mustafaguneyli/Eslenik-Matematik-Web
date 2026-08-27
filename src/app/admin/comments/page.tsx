import { AdminShell } from "@/components/layout/admin-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { updateCommentStatusAction } from "@/lib/actions/admin";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

const STATUS_LABELS = {
  PUBLISHED: "Yayında",
  PENDING: "Beklemede",
  HIDDEN: "Gizli",
  DELETED: "Silinmiş",
} as const;

export default async function AdminCommentsPage() {
  const user = await requireAdmin();
  const comments = await db.comment.findMany({
    include: { user: { include: { profile: true } }, pdf: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <AdminShell
      user={user}
      title="Yorum Moderasyonu"
      description="Yorumları yayına almadan önce kontrol et, gizle veya gerekirse kaldır."
    >
      <Card className="space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Yorum Kuyruğu</p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
            Son yorumlar
          </h2>
        </div>

        <div className="space-y-4">
          {comments.length ? (
            comments.map((comment) => (
              <div key={comment.id} className="space-y-4 rounded-[28px] border border-[var(--border)] bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-[var(--foreground)]">
                      {comment.authorName ?? comment.user.profile?.displayName ?? comment.user.profile?.username ?? "Anonim"}
                    </p>
                    <p className="mt-1 text-sm text-[var(--muted)]">{comment.pdf.title}</p>
                  </div>
                  <span className="rounded-full bg-[var(--surface)] px-3 py-1 text-xs font-semibold text-[var(--primary)]">
                    {STATUS_LABELS[comment.status]}
                  </span>
                </div>

                <p className="text-sm leading-7 text-[var(--foreground)]">{comment.content}</p>

                <div className="flex flex-wrap gap-3">
                  <form action={updateCommentStatusAction.bind(null, comment.id, "PUBLISHED")}>
                    <Button variant="secondary">Yayına Al</Button>
                  </form>
                  <form action={updateCommentStatusAction.bind(null, comment.id, "HIDDEN")}>
                    <Button variant="ghost">Gizle</Button>
                  </form>
                  <form action={updateCommentStatusAction.bind(null, comment.id, "DELETED")}>
                    <Button variant="danger">Sil</Button>
                  </form>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-[28px] border border-dashed border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--muted)]">
              Gösterilecek yorum bulunmuyor.
            </div>
          )}
        </div>
      </Card>
    </AdminShell>
  );
}
