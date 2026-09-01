import { SlidersHorizontal } from "lucide-react";

import { DistributionBoard } from "@/components/distribution/distribution-board";
import { StudentShell } from "@/components/layout/student-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { requireUser } from "@/lib/auth";
import { EXAM_LABELS } from "@/lib/constants";
import { getExamDistributionData } from "@/lib/queries";

export default async function DistributionPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const user = await requireUser();
  const examType = user.profile?.examType ?? "TYT";
  const selectedExam = typeof params.exam === "string" && params.exam ? params.exam : examType;
  const data = await getExamDistributionData(selectedExam as "LGS" | "TYT" | "AYT");

  return (
    <StudentShell
      user={user}
      variant="compact"
      eyebrow="Dağılım"
      searchAction="/pdfs"
      title="Soru Dağılımı"
      description="Seçili sınavın resmi soru dağılımını ve konu bazlı yoğunluğunu tek ekranda incele."
    >
      <Card className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--primary)]">Sınav seçimi</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--foreground)]">
              {EXAM_LABELS[selectedExam as keyof typeof EXAM_LABELS] ?? selectedExam} dağılımı
            </h2>
          </div>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--surface)] text-[var(--primary)]">
            <SlidersHorizontal className="h-4 w-4" />
          </div>
        </div>

        <form className="flex flex-wrap gap-3">
          <Select name="exam" defaultValue={selectedExam} className="max-w-xs">
            <option value="LGS">LGS</option>
            <option value="TYT">TYT</option>
            <option value="AYT">AYT</option>
          </Select>
          <Button type="submit">Dağılımı Göster</Button>
        </form>
      </Card>

      <section className="grid w-full gap-6 xl:grid-cols-2">
        <DistributionBoard
          title="Sınav Soru Dağılımı"
          description="Test bölümü ve ders bazında beklenen soru sayıları."
          items={data.sections.items}
          total={data.sections.total}
          chartVariant="donut"
        />
        <DistributionBoard
          title="Konu Dağılımı"
          description="Aynı sınav içinde konuların soru yoğunluğu."
          items={data.topics.items}
          total={data.topics.total}
          chartVariant="bars"
        />
      </section>
    </StudentShell>
  );
}
