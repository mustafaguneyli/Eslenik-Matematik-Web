import { updateExamPreferenceAction } from "@/lib/actions/auth";
import { requireUser } from "@/lib/auth";
import { SubmitButton } from "@/components/forms/submit-button";
import { StudentShell } from "@/components/layout/student-shell";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/select";

export default async function OnboardingPage() {
  const user = await requireUser();

  return (
    <StudentShell
      user={user}
      variant="compact"
      eyebrow="Hoş geldin"
      title="Hangi sınava hazırlanıyorsun?"
      description="Bu tercih dashboard önerilerini, günlük soruyu ve soru akışını kişiselleştirir."
    >
      <Card className="w-full max-w-2xl space-y-4">
        <form action={updateExamPreferenceAction} className="space-y-4">
          <Select name="examType" defaultValue={user.profile?.examType ?? "TYT"}>
            <option value="LGS">LGS</option>
            <option value="TYT">TYT</option>
            <option value="AYT">AYT</option>
          </Select>
          <SubmitButton label="Tercihi Kaydet" />
        </form>
      </Card>
    </StudentShell>
  );
}
