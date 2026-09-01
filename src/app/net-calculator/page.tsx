import { saveNetRecordAction } from "@/lib/actions/student";
import { requireUser } from "@/lib/auth";
import { StudentShell } from "@/components/layout/student-shell";
import { SubmitButton } from "@/components/forms/submit-button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { db } from "@/lib/db";

export default async function NetCalculatorPage() {
  const user = await requireUser();
  const exams = await db.exam.findMany();

  return (
    <StudentShell
      user={user}
      variant="compact"
      eyebrow="Net"
      title="Net Hesaplayıcı"
      description="Doğru, yanlış ve boş sayılarını gir; netini kaydedip ilerleme paneline taşı."
    >
      <Card className="w-full max-w-2xl space-y-4">
        <form action={saveNetRecordAction} className="grid gap-4 md:grid-cols-2">
          <Select name="examId" defaultValue={exams.find((exam) => exam.type === (user.profile?.examType ?? "TYT"))?.id}>
            {exams.map((exam) => (
              <option key={exam.id} value={exam.id}>{exam.name}</option>
            ))}
          </Select>
          <Input name="section" defaultValue="Matematik" />
          <Input name="correct" type="number" placeholder="Doğru" />
          <Input name="wrong" type="number" placeholder="Yanlış" />
          <Input name="blank" type="number" placeholder="Boş" />
          <div className="md:col-span-2">
            <SubmitButton label="Net Kaydını Kaydet" />
          </div>
        </form>
      </Card>
    </StudentShell>
  );
}
