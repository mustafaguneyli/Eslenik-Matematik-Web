"use server";

import { revalidatePath } from "next/cache";
import sanitizeHtml from "sanitize-html";
import { FavoriteType, SavedQuestionType } from "@prisma/client";
import { z } from "zod";

import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { assertRateLimit } from "@/lib/rate-limit";
import { calculateNet } from "@/lib/utils";

async function touchStreak(userId: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const existing = await db.streakDay.findUnique({
    where: { userId_date: { userId, date: today } },
  });

  if (!existing) {
    await db.streakDay.create({
      data: { userId, date: today, qualifyingActions: 1 },
    });
  }

  const streakDays = await db.streakDay.findMany({
    where: { userId },
    orderBy: { date: "desc" },
    take: 30,
  });

  let current = 0;
  const cursor = new Date(today);
  for (const day of streakDays) {
    const normalized = new Date(day.date);
    normalized.setHours(0, 0, 0, 0);
    if (normalized.getTime() === cursor.getTime()) {
      current += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
  }

  const profile = await db.profile.findUnique({ where: { userId } });
  await db.profile.update({
    where: { userId },
    data: {
      streakCurrent: current,
      streakBest: Math.max(current, profile?.streakBest ?? 0),
    },
  });
}

export async function answerQuestionAction(input: {
  questionId: string;
  selectedOption: string;
  timeSpentSeconds: number;
}) {
  const user = await requireUser();
  const question = await db.question.findUnique({
    where: { id: input.questionId },
    include: { pdf: true, topic: true },
  });

  if (!question) {
    throw new Error("Soru bulunamadı.");
  }

  const isCorrect = question.correctOption === input.selectedOption;

  await db.questionAttempt.create({
    data: {
      userId: user.id,
      questionId: question.id,
      selectedOption: input.selectedOption,
      isCorrect,
      timeSpentSeconds: input.timeSpentSeconds,
    },
  });

  await db.question.update({
    where: { id: question.id },
    data: {
      answerCount: { increment: 1 },
      correctCount: isCorrect ? { increment: 1 } : undefined,
      wrongCount: !isCorrect ? { increment: 1 } : undefined,
    },
  });

  await db.profile.update({
    where: { userId: user.id },
    data: {
      totalSolved: { increment: 1 },
      totalCorrect: isCorrect ? { increment: 1 } : undefined,
      totalWrong: !isCorrect ? { increment: 1 } : undefined,
      totalStudyMinutes: { increment: Math.max(1, Math.round(input.timeSpentSeconds / 60)) },
    },
  });

  await db.userTopicStat.upsert({
    where: { userId_topicId: { userId: user.id, topicId: question.topicId } },
    create: {
      userId: user.id,
      topicId: question.topicId,
      solvedCount: 1,
      correctCount: isCorrect ? 1 : 0,
      wrongCount: !isCorrect ? 1 : 0,
      successRate: isCorrect ? 100 : 0,
    },
    update: {
      solvedCount: { increment: 1 },
      correctCount: isCorrect ? { increment: 1 } : undefined,
      wrongCount: !isCorrect ? { increment: 1 } : undefined,
    },
  });

  const topicStat = await db.userTopicStat.findUnique({
    where: { userId_topicId: { userId: user.id, topicId: question.topicId } },
  });
  if (topicStat) {
    await db.userTopicStat.update({
      where: { id: topicStat.id },
      data: {
        successRate: topicStat.solvedCount
          ? ((topicStat.correctCount) / topicStat.solvedCount) * 100
          : 0,
      },
    });
  }

  await db.userPdfProgress.upsert({
    where: { userId_pdfId: { userId: user.id, pdfId: question.pdfId } },
    create: {
      userId: user.id,
      pdfId: question.pdfId,
      currentQuestion: question.number + 1,
      completedQuestions: 1,
      correctAnswers: isCorrect ? 1 : 0,
      wrongAnswers: !isCorrect ? 1 : 0,
      isCompleted: false,
    },
    update: {
      currentQuestion: question.number + 1,
      completedQuestions: { increment: 1 },
      correctAnswers: isCorrect ? { increment: 1 } : undefined,
      wrongAnswers: !isCorrect ? { increment: 1 } : undefined,
    },
  });

  if (!isCorrect) {
    await db.savedQuestion.upsert({
      where: {
        userId_questionId_type: {
          userId: user.id,
          questionId: question.id,
          type: SavedQuestionType.WRONG,
        },
      },
      create: {
        userId: user.id,
        questionId: question.id,
        type: SavedQuestionType.WRONG,
      },
      update: {},
    });
  }

  await touchStreak(user.id);
  revalidatePath(`/question-mode/${question.pdf.slug}`);
  revalidatePath("/dashboard");
  revalidatePath("/progress");
  revalidatePath("/wrong-questions");

  return { isCorrect, correctOption: question.correctOption, explanation: question.explanation };
}

export async function toggleFavoriteAction(input: {
  type: FavoriteType;
  targetId: string;
}) {
  const user = await requireUser();
  const existing = await db.favorite.findFirst({
    where: {
      userId: user.id,
      pdfId: input.type === FavoriteType.PDF ? input.targetId : undefined,
      questionId: input.type === FavoriteType.QUESTION ? input.targetId : undefined,
      flashcardId: input.type === FavoriteType.FLASHCARD ? input.targetId : undefined,
    },
  });

  if (existing) {
    await db.favorite.delete({ where: { id: existing.id } });
  } else {
    await db.favorite.create({
      data: {
        userId: user.id,
        type: input.type,
        pdfId: input.type === FavoriteType.PDF ? input.targetId : undefined,
        questionId: input.type === FavoriteType.QUESTION ? input.targetId : undefined,
        flashcardId: input.type === FavoriteType.FLASHCARD ? input.targetId : undefined,
      },
    });
  }

  revalidatePath("/favorites");
  revalidatePath("/dashboard");
}

export async function toggleSavedQuestionAction(input: {
  questionId: string;
  type: SavedQuestionType;
}) {
  const user = await requireUser();
  const existing = await db.savedQuestion.findUnique({
    where: {
      userId_questionId_type: {
        userId: user.id,
        questionId: input.questionId,
        type: input.type,
      },
    },
  });

  if (existing) {
    await db.savedQuestion.delete({ where: { id: existing.id } });
  } else {
    await db.savedQuestion.create({
      data: { userId: user.id, questionId: input.questionId, type: input.type },
    });
  }

  revalidatePath("/wrong-questions");
  revalidatePath("/favorites");
}

export async function createCommentAction(formData: FormData) {
  const user = await requireUser();
  const pdfId = String(formData.get("pdfId") ?? "");
  const rawAuthorName = String(formData.get("authorName") ?? "");
  const rawContent = String(formData.get("content") ?? "");

  assertRateLimit(`comment:${user.id}`, 8, 60_000);

  const authorName = sanitizeHtml(rawAuthorName, { allowedTags: [], allowedAttributes: {} }).trim();
  const content = sanitizeHtml(rawContent, { allowedTags: [], allowedAttributes: {} }).trim();
  if (!authorName) {
    throw new Error("Rumuz boş olamaz.");
  }
  if (!content) {
    throw new Error("Yorum boş olamaz.");
  }

  await db.comment.create({
    data: {
      userId: user.id,
      pdfId,
      authorName,
      content,
      status: "PUBLISHED",
    },
  });

  await db.pdfResource.update({
    where: { id: pdfId },
    data: {
      commentCount: { increment: 1 },
    },
  });

  const pdf = await db.pdfResource.findUnique({ where: { id: pdfId } });
  revalidatePath("/pdfs");
  if (pdf) {
    revalidatePath(`/pdfs/${pdf.slug}`);
  }
}

export async function toggleCommentLikeAction(commentId: string) {
  const user = await requireUser();
  const existing = await db.commentLike.findUnique({
    where: { userId_commentId: { userId: user.id, commentId } },
  });

  if (existing) {
    await db.commentLike.delete({ where: { id: existing.id } });
    await db.comment.update({ where: { id: commentId }, data: { likeCount: { decrement: 1 } } });
  } else {
    await db.commentLike.create({ data: { userId: user.id, commentId } });
    await db.comment.update({ where: { id: commentId }, data: { likeCount: { increment: 1 } } });
  }

  revalidatePath("/pdfs");
  const comment = await db.comment.findUnique({ where: { id: commentId }, include: { pdf: true } });
  if (comment?.pdf) {
    revalidatePath(`/pdfs/${comment.pdf.slug}`);
  }
}

export async function answerDailyQuestionAction(input: { dailyQuestionId: string; selectedOption: string }) {
  const user = await requireUser();
  const daily = await db.dailyQuestion.findUnique({
    where: { id: input.dailyQuestionId },
  });
  if (!daily) throw new Error("Günün sorusu bulunamadı.");

  const existing = await db.dailyQuestionAnswer.findUnique({
    where: { userId_dailyQuestionId: { userId: user.id, dailyQuestionId: daily.id } },
  });

  if (existing) {
    return { isCorrect: existing.isCorrect, correctOption: daily.correctOption, alreadyAnswered: true };
  }

  const isCorrect = input.selectedOption === daily.correctOption;
  await db.dailyQuestionAnswer.create({
    data: {
      userId: user.id,
      dailyQuestionId: daily.id,
      selectedOption: input.selectedOption,
      isCorrect,
    },
  });

  await touchStreak(user.id);
  revalidatePath("/daily-question");
  revalidatePath("/dashboard");

  return { isCorrect, correctOption: daily.correctOption, alreadyAnswered: false };
}

const mockExamSchema = z.object({
  title: z.string().min(3),
  examId: z.string().min(1),
  mathematicsNet: z.coerce.number(),
  turkishNet: z.coerce.number().optional().default(0),
  socialNet: z.coerce.number().optional().default(0),
  scienceNet: z.coerce.number().optional().default(0),
});

export async function saveMockExamAction(formData: FormData) {
  const user = await requireUser();
  const parsed = mockExamSchema.parse({
    title: String(formData.get("title") ?? ""),
    examId: String(formData.get("examId") ?? ""),
    mathematicsNet: formData.get("mathematicsNet"),
    turkishNet: formData.get("turkishNet"),
    socialNet: formData.get("socialNet"),
    scienceNet: formData.get("scienceNet"),
  });

  const totalNet = parsed.mathematicsNet + parsed.turkishNet + parsed.socialNet + parsed.scienceNet;

  await db.mockExam.create({
    data: {
      userId: user.id,
      examId: parsed.examId,
      title: parsed.title,
      mathematicsNet: parsed.mathematicsNet,
      turkishNet: parsed.turkishNet,
      socialNet: parsed.socialNet,
      scienceNet: parsed.scienceNet,
      totalNet,
    },
  });

  revalidatePath("/mock-exams");
  revalidatePath("/progress");
}

export async function saveNetRecordAction(formData: FormData) {
  const user = await requireUser();
  const examId = String(formData.get("examId") ?? "");
  const section = String(formData.get("section") ?? "Matematik");
  const correct = Number(formData.get("correct") ?? 0);
  const wrong = Number(formData.get("wrong") ?? 0);
  const blank = Number(formData.get("blank") ?? 0);

  await db.netRecord.create({
    data: {
      userId: user.id,
      examId,
      section,
      correct,
      wrong,
      blank,
      net: calculateNet(correct, wrong),
    },
  });

  revalidatePath("/net-calculator");
  revalidatePath("/progress");
}

export async function updateProfileAction(formData: FormData) {
  const user = await requireUser();

  await db.profile.update({
    where: { userId: user.id },
    data: {
      displayName: String(formData.get("displayName") ?? ""),
      classLevel: String(formData.get("classLevel") ?? ""),
      bio: String(formData.get("bio") ?? ""),
      targetDailyQuestions: Number(formData.get("targetDailyQuestions") ?? 30),
      examType: String(formData.get("examType") ?? "TYT") as "LGS" | "TYT" | "AYT",
    },
  });

  revalidatePath("/profile");
  revalidatePath("/settings");
  revalidatePath("/dashboard");
}
