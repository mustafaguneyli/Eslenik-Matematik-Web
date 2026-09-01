import { updateProfileAction } from "@/lib/actions/student";
import { requireUser } from "@/lib/auth";
import { StudentShell } from "@/components/layout/student-shell";
import { SubmitButton } from "@/components/forms/submit-button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default async function SettingsPage() {
  const user = await requireUser();

  return (
    <StudentShell
      user={user}
      variant="compact"
      eyebrow="Ayarlar"
      title="Ayarlar"
      description="Profil bilgilerini, hedefini ve sınav tipini güncelle."
    >
      <Card className="w-full max-w-3xl space-y-4">
        <form action={updateProfileAction} className="space-y-4">
          <Input name="displayName" defaultValue={user.profile?.displayName ?? ""} placeholder="Adın" />
          <Input name="classLevel" defaultValue={user.profile?.classLevel ?? ""} placeholder="Sınıf" />
          <Select name="examType" defaultValue={user.profile?.examType ?? "TYT"}>
            <option value="LGS">LGS</option>
            <option value="TYT">TYT</option>
            <option value="AYT">AYT</option>
          </Select>
          <Input name="targetDailyQuestions" type="number" defaultValue={String(user.profile?.targetDailyQuestions ?? 30)} />
          <Textarea name="bio" defaultValue={user.profile?.bio ?? ""} placeholder="Kısa not" />
          <SubmitButton label="Ayarları Kaydet" />
        </form>
      </Card>
    </StudentShell>
  );
}
