import { redirect } from "next/navigation";

export default async function QuestionBankPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const query = new URLSearchParams();

  if (typeof params.q === "string" && params.q) query.set("q", params.q);
  if (typeof params.exam === "string" && params.exam) query.set("exam", params.exam);
  if (typeof params.difficulty === "string" && params.difficulty) query.set("difficulty", params.difficulty);
  if (typeof params.topic === "string" && params.topic) query.set("topic", params.topic);

  const suffix = query.toString();
  redirect(suffix ? `/pdfs?${suffix}` : "/pdfs");
}
