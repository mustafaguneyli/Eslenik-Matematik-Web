"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { GraduationCap } from "lucide-react";

import { updateExamPreferenceAction } from "@/lib/actions/auth";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/utils";

type ExamPreferenceSelectProps = {
  value: string;
  className?: string;
};

export function ExamPreferenceSelect({ value, className }: ExamPreferenceSelectProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function handleChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const formData = new FormData();
    formData.set("examType", event.target.value);

    startTransition(async () => {
      await updateExamPreferenceAction(formData);
      router.refresh();
    });
  }

  return (
    <div
      className={cn(
        "rounded-[20px] border border-white/70 bg-white/75 px-4 py-4 shadow-sm backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-medium text-[var(--muted)]">Seçili sınav</p>
        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
          <GraduationCap className="h-4 w-4" />
        </span>
      </div>

      <Select
        key={value}
        name="examType"
        defaultValue={value}
        disabled={pending}
        onChange={handleChange}
        className="mt-3 h-10 border-[var(--border)] bg-white/90 px-3 text-base font-semibold shadow-none"
        aria-label="Sınav tipini seç"
      >
        <option value="LGS">LGS</option>
        <option value="TYT">TYT</option>
        <option value="AYT">AYT</option>
      </Select>
    </div>
  );
}
