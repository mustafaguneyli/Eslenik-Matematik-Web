import { redirect } from "next/navigation";

export default async function QuestionModePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  redirect(`/pdfs/${slug}/viewer`);
}
