import { AdminShell } from "@/components/layout/admin-shell";
import { Card } from "@/components/ui/card";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function AdminVideosPage() {
  const user = await requireAdmin();
  const videos = await db.video.findMany({
    include: { pdf: true, question: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <AdminShell
      user={user}
      title="Video Çözümleri"
      description="PDF ve soru bazlı çözüm videolarını tek listeden denetle."
    >
      <Card className="space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Video Arşivi</p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
            Bağlı çözüm videoları
          </h2>
        </div>

        <div className="space-y-4">
          {videos.length ? (
            videos.map((video) => (
              <div key={video.id} className="rounded-[28px] border border-[var(--border)] bg-white p-5">
                <p className="font-semibold text-[var(--foreground)]">{video.title}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">{video.pdf?.title ?? video.question?.content ?? "Bağlantı yok"}</p>
                <a href={video.url} target="_blank" rel="noreferrer" className="mt-3 block text-sm font-semibold text-[var(--primary)]">
                  {video.url}
                </a>
              </div>
            ))
          ) : (
            <div className="rounded-[28px] border border-dashed border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--muted)]">
              Henüz kayıtlı çözüm videosu yok.
            </div>
          )}
        </div>
      </Card>
    </AdminShell>
  );
}
