import { Heart, MessageSquareText } from "lucide-react";

import { SubmitButton } from "@/components/forms/submit-button";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createCommentAction, toggleCommentLikeAction } from "@/lib/actions/student";
import { getInitials } from "@/lib/utils";

export function CommentSection({
  pdfId,
  comments,
}: {
  pdfId: string;
  comments: Array<{
    id: string;
    authorName: string | null;
    content: string;
    likeCount: number;
    createdAt: Date;
    user: {
      profile: {
        username: string;
        displayName: string | null;
      } | null;
    };
  }>;
}) {
  return (
    <div className="space-y-6">
      <Card className="space-y-5">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--primary-soft)] text-[var(--primary)]">
            <MessageSquareText className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Yorumlar</p>
            <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              PDF hakkındaki düşünceni yaz
            </h3>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
              Hesap adı göstermeden yalnızca rumuzla yorum bırakabilirsin.
            </p>
          </div>
        </div>

        <form action={createCommentAction} className="grid gap-4">
          <input type="hidden" name="pdfId" value={pdfId} />
          <label className="block space-y-2 text-sm font-medium text-[var(--foreground)]">
            <span>Rumuz</span>
            <Input name="authorName" placeholder="Örnek: ProblemAvcısı12" maxLength={40} />
          </label>
          <label className="block space-y-2 text-sm font-medium text-[var(--foreground)]">
            <span>Yorumunuz</span>
            <Textarea name="content" placeholder="Bu PDF ile ilgili kısa yorumunu yaz..." maxLength={600} />
          </label>
          <SubmitButton label="Yorum Yap" />
        </form>
      </Card>

      <div className="space-y-4">
        {comments.length ? (
          comments.map((comment) => {
            const author = comment.authorName ?? comment.user.profile?.displayName ?? comment.user.profile?.username ?? "Anonim";

            return (
              <Card key={comment.id} className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--surface)] font-semibold text-[var(--primary)]">
                      {getInitials(author)}
                    </div>
                    <div>
                      <p className="font-semibold text-[var(--foreground)]">{author}</p>
                      <p className="mt-1 text-xs text-[var(--muted)]">
                        {new Intl.DateTimeFormat("tr-TR", { dateStyle: "medium", timeStyle: "short" }).format(comment.createdAt)}
                      </p>
                    </div>
                  </div>
                  <form action={toggleCommentLikeAction.bind(null, comment.id)}>
                    <Button variant="ghost" size="sm">
                      <Heart className="h-4 w-4" />
                      {comment.likeCount}
                    </Button>
                  </form>
                </div>
                <p className="text-sm leading-7 text-[var(--foreground)]">{comment.content}</p>
              </Card>
            );
          })
        ) : (
          <Card className="rounded-[28px] border-dashed bg-[var(--surface)]">
            <p className="text-sm leading-7 text-[var(--muted)]">
              Henüz yorum yapılmamış. İlk yorumu bırakarak diğer öğrenciler için küçük bir yol gösterici olabilirsin.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
