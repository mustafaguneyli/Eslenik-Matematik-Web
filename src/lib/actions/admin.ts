"use server";

import { revalidatePath } from "next/cache";
import { Difficulty } from "@prisma/client";

import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { saveUploadedFile } from "@/lib/upload";
import { toSlug } from "@/lib/utils";

export async function createPdfAction(formData: FormData) {
  await requireAdmin();
  const title = String(formData.get("title") ?? "");
  const slug = toSlug(title);
  const coverFile = formData.get("coverImage");
  const pdfFile = formData.get("pdfFile");

  const [coverImage, pdfPath] = await Promise.all([
    coverFile instanceof File ? saveUploadedFile(coverFile, "covers") : Promise.resolve(null),
    pdfFile instanceof File ? saveUploadedFile(pdfFile, "pdfs") : Promise.resolve(null),
  ]);

  await db.pdfResource.create({
    data: {
      title,
      slug,
      description: String(formData.get("description") ?? ""),
      coverImage,
      pdfPath,
      examId: String(formData.get("examId") ?? ""),
      subjectId: String(formData.get("subjectId") ?? ""),
      topicId: String(formData.get("topicId") ?? ""),
      subTopicId: String(formData.get("subTopicId") ?? "") || undefined,
      difficulty: String(formData.get("difficulty") ?? "MEDIUM") as Difficulty,
      questionCount: Number(formData.get("questionCount") ?? 0),
      youtubeUrl: String(formData.get("youtubeUrl") ?? "") || undefined,
      answerKey: String(formData.get("answerKey") ?? "") || undefined,
      status: String(formData.get("status") ?? "DRAFT") as "DRAFT" | "PUBLISHED" | "HIDDEN" | "SCHEDULED",
      publishedAt: formData.get("publishedAt") ? new Date(String(formData.get("publishedAt"))) : null,
      downloadEnabled: formData.get("downloadEnabled") === "on",
    },
  });

  revalidatePath("/admin/pdfs");
  revalidatePath("/pdfs");
}

export async function createQuestionAction(formData: FormData) {
  await requireAdmin();
  await db.question.create({
    data: {
      pdfId: String(formData.get("pdfId") ?? ""),
      number: Number(formData.get("number") ?? 1),
      content: String(formData.get("content") ?? ""),
      latex: String(formData.get("latex") ?? "") || undefined,
      examId: String(formData.get("examId") ?? ""),
      subjectId: String(formData.get("subjectId") ?? ""),
      topicId: String(formData.get("topicId") ?? ""),
      subTopicId: String(formData.get("subTopicId") ?? "") || undefined,
      difficulty: String(formData.get("difficulty") ?? "MEDIUM") as Difficulty,
      correctOption: String(formData.get("correctOption") ?? "A"),
      explanation: String(formData.get("explanation") ?? "") || undefined,
      videoUrl: String(formData.get("videoUrl") ?? "") || undefined,
      options: {
        create: ["A", "B", "C", "D", "E"].map((key) => ({
          key,
          text: String(formData.get(`option${key}`) ?? ""),
        })),
      },
    },
  });

  revalidatePath("/admin/questions");
}

export async function createFlashcardAction(formData: FormData) {
  await requireAdmin();
  await db.flashcard.create({
    data: {
      title: String(formData.get("title") ?? ""),
      front: String(formData.get("front") ?? ""),
      back: String(formData.get("back") ?? ""),
      category: String(formData.get("category") ?? ""),
      examId: String(formData.get("examId") ?? "") || undefined,
      topicId: String(formData.get("topicId") ?? "") || undefined,
    },
  });

  revalidatePath("/admin/flashcards");
  revalidatePath("/flashcards");
}

export async function createLearningOutcomeAction(formData: FormData) {
  await requireAdmin();
  await db.learningOutcome.create({
    data: {
      code: String(formData.get("code") ?? ""),
      title: String(formData.get("title") ?? ""),
      description: String(formData.get("description") ?? "") || undefined,
    },
  });

  revalidatePath("/admin/outcomes");
}

export async function createBadgeAction(formData: FormData) {
  await requireAdmin();
  const name = String(formData.get("name") ?? "");
  await db.badge.create({
    data: {
      name,
      slug: toSlug(name),
      description: String(formData.get("description") ?? ""),
      icon: String(formData.get("icon") ?? "🏆"),
      conditionType: String(formData.get("conditionType") ?? "manual"),
      conditionValue: Number(formData.get("conditionValue") ?? 0),
    },
  });

  revalidatePath("/admin/badges");
}

export async function createDailyQuestionAction(formData: FormData) {
  await requireAdmin();
  await db.dailyQuestion.create({
    data: {
      examId: String(formData.get("examId") ?? ""),
      questionText: String(formData.get("questionText") ?? ""),
      latex: String(formData.get("latex") ?? "") || undefined,
      optionA: String(formData.get("optionA") ?? ""),
      optionB: String(formData.get("optionB") ?? ""),
      optionC: String(formData.get("optionC") ?? ""),
      optionD: String(formData.get("optionD") ?? ""),
      optionE: String(formData.get("optionE") ?? ""),
      correctOption: String(formData.get("correctOption") ?? "A"),
      videoUrl: String(formData.get("videoUrl") ?? "") || undefined,
      publishedFor: new Date(String(formData.get("publishedFor") ?? new Date().toISOString())),
    },
  });

  revalidatePath("/admin/daily-question");
  revalidatePath("/daily-question");
}

export async function updateCommentStatusAction(commentId: string, status: "PUBLISHED" | "PENDING" | "HIDDEN" | "DELETED") {
  await requireAdmin();
  await db.comment.update({
    where: { id: commentId },
    data: { status },
  });

  revalidatePath("/admin/comments");
  revalidatePath("/pdfs");
}

export async function toggleUserStateAction(input: { userId: string; mode: "active" | "banned" }) {
  await requireAdmin();
  const user = await db.user.findUnique({ where: { id: input.userId } });
  if (!user) return;

  await db.user.update({
    where: { id: user.id },
    data: input.mode === "active" ? { isActive: !user.isActive } : { isBanned: !user.isBanned },
  });

  revalidatePath("/admin/users");
}

export async function createCategoryAction(formData: FormData) {
  await requireAdmin();
  const level = String(formData.get("level") ?? "");
  const name = String(formData.get("name") ?? "");
  const slug = toSlug(name);

  if (level === "subject") {
    await db.subject.create({
      data: {
        examId: String(formData.get("examId") ?? ""),
        name,
        slug,
      },
    });
  }

  if (level === "topic") {
    await db.topic.create({
      data: {
        subjectId: String(formData.get("subjectId") ?? ""),
        name,
        slug,
      },
    });
  }

  if (level === "subtopic") {
    await db.subTopic.create({
      data: {
        topicId: String(formData.get("topicId") ?? ""),
        name,
        slug,
      },
    });
  }

  revalidatePath("/admin/categories");
}

export async function createDistributionAction(formData: FormData) {
  await requireAdmin();

  const kind = String(formData.get("kind") ?? "EXAM_SECTION") as "EXAM_SECTION" | "TOPIC";
  const examId = String(formData.get("examId") ?? "");
  const label = String(formData.get("label") ?? "").trim();
  const questionCount = Number(formData.get("questionCount") ?? 0);
  const sortOrder = Number(formData.get("sortOrder") ?? 0);
  const subjectId = String(formData.get("subjectId") ?? "") || undefined;
  const topicId = String(formData.get("topicId") ?? "") || undefined;

  if (!examId || !label || questionCount <= 0) return;

  await db.examDistribution.create({
    data: {
      examId,
      kind,
      label,
      questionCount,
      sortOrder,
      subjectId: kind === "EXAM_SECTION" ? subjectId : undefined,
      topicId: kind === "TOPIC" ? topicId : undefined,
    },
  });

  revalidatePath("/admin/distribution");
  revalidatePath("/dagilim");
}

export async function deleteDistributionAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;

  await db.examDistribution.delete({ where: { id } });
  revalidatePath("/admin/distribution");
  revalidatePath("/dagilim");
}
