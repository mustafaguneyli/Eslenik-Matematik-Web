import { AdminShell } from "@/components/layout/admin-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AdminEmptyState } from "@/components/admin/admin-empty-state";
import { AdminSection } from "@/components/admin/admin-section";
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
      <Card className="space-y-5 p-4 sm:p-6">
        <AdminSection eyebrow="Yorum Kuyruğu" title="Son yorumlar" />

        <div className="space-y-4">
          {comments.length ? (
            comments.map((comment) => (
              <div key={comment.id} className="space-y-4 rounded-[20px] border border-[var(--border)] bg-white p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-0">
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

                <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:gap-3">
                  <form action={updateCommentStatusAction.bind(null, comment.id, "PUBLISHED")} className="sm:contents">
                    <Button variant="secondary" className="w-full sm:w-auto">
                      Yayına Al
                    </Button>
                  </form>
                  <form action={updateCommentStatusAction.bind(null, comment.id, "HIDDEN")} className="sm:contents">
                    <Button variant="ghost" className="w-full sm:w-auto">
                      Gizle
                    </Button>
                  </form>
                  <form action={updateCommentStatusAction.bind(null, comment.id, "DELETED")} className="sm:contents">
                    <Button variant="danger" className="w-full sm:w-auto">
                      Sil
                    </Button>
                  </form>
                </div>
              </div>
            ))
          ) : (
            <AdminEmptyState title="Gösterilecek yorum bulunmuyor." />
          )}
        </div>
      </Card>
    </AdminShell>
  );
}
