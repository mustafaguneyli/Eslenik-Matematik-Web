import { ExamType, FavoriteType, SavedQuestionType } from "@prisma/client";
import { startOfDay, subDays } from "date-fns";

import { db } from "@/lib/db";

export async function getDashboardData(userId: string, examType: ExamType) {
  const [user, pdfProgress, weakTopics, recommendedPdfs, recentPdfs, mockExams, topicStats, badges, notifications] =
    await Promise.all([
      db.user.findUnique({
        where: { id: userId },
        include: {
          profile: true,
          userBadges: { include: { badge: true }, orderBy: { earnedAt: "desc" }, take: 4 },
        },
      }),
      db.userPdfProgress.findFirst({
        where: { userId, pdf: { exam: { type: examType } } },
        include: {
          pdf: { include: { topic: true, subject: true } },
        },
        orderBy: { updatedAt: "desc" },
      }),
      db.userTopicStat.findMany({
        where: { userId, topic: { subject: { exam: { type: examType } } } },
        include: { topic: true },
        orderBy: { successRate: "asc" },
        take: 3,
      }),
      db.pdfResource.findMany({
        where: { exam: { type: examType }, status: "PUBLISHED" },
        include: { topic: true, subject: true },
        orderBy: [{ completionCount: "desc" }, { publishedAt: "desc" }],
        take: 4,
      }),
      db.pdfResource.findMany({
        where: { exam: { type: examType }, status: "PUBLISHED" },
        include: { topic: true, subject: true },
        orderBy: { publishedAt: "desc" },
        take: 4,
      }),
      db.mockExam.findMany({
        where: { userId, exam: { type: examType } },
        orderBy: { createdAt: "asc" },
      }),
      db.userTopicStat.findMany({
        where: { userId, topic: { subject: { exam: { type: examType } } } },
        include: { topic: true },
        orderBy: { solvedCount: "desc" },
      }),
      db.userBadge.findMany({
        where: { userId },
        include: { badge: true },
        take: 6,
        orderBy: { earnedAt: "desc" },
      }),
      db.notification.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: 6,
      }),
    ]);

  const weeklyAttempts = await db.questionAttempt.findMany({
    where: {
      userId,
      createdAt: { gte: subDays(new Date(), 7) },
      question: { exam: { type: examType } },
    },
    include: {
      question: true,
    },
  });

  const weeklyCorrect = weeklyAttempts.filter((attempt) => attempt.isCorrect).length;
  const weeklyWrong = weeklyAttempts.length - weeklyCorrect;
  const weeklyMinutes = Math.round(weeklyAttempts.reduce((sum, attempt) => sum + attempt.timeSpentSeconds, 0) / 60);
  const weeklyVideoViews = await db.videoView.count({
    where: {
      userId,
      watchedAt: { gte: subDays(new Date(), 7) },
    },
  });

  return {
    user,
    pdfProgress,
    weakTopics,
    recommendedPdfs,
    recentPdfs,
    mockExams,
    topicStats,
    badges,
    notifications,
    weekly: {
      solved: weeklyAttempts.length,
      correct: weeklyCorrect,
      wrong: weeklyWrong,
      successRate: weeklyAttempts.length ? (weeklyCorrect / weeklyAttempts.length) * 100 : 0,
      videoViews: weeklyVideoViews,
      minutes: weeklyMinutes,
    },
  };
}

export async function getPdfLibrary(filters: {
  exam?: string;
  difficulty?: string;
  topic?: string;
  search?: string;
  userId?: string;
}) {
  const progressWhere = filters.userId ? { userId: filters.userId } : { userId: "__never__" };

  return db.pdfResource.findMany({
    where: {
      status: "PUBLISHED",
      exam: filters.exam ? { type: filters.exam as ExamType } : undefined,
      difficulty: filters.difficulty ? (filters.difficulty as "EASY" | "MEDIUM" | "HARD") : undefined,
      topic: filters.topic ? { is: { slug: filters.topic } } : undefined,
      OR: filters.search
        ? [
            { title: { contains: filters.search } },
            { description: { contains: filters.search } },
            { topic: { is: { name: { contains: filters.search } } } },
          ]
        : undefined,
    },
    include: {
      exam: true,
      subject: true,
      topic: true,
      subTopic: true,
      comments: true,
      favorites: true,
      videos: {
        take: 1,
      },
      progress: {
        where: progressWhere,
        orderBy: { updatedAt: "desc" },
        take: 1,
      },
    },
    orderBy: [{ publishedAt: "desc" }, { completionCount: "desc" }],
  });
}

export async function getPdfDetail(slug: string, userId?: string) {
  const pdf = await db.pdfResource.findUnique({
    where: { slug },
    include: {
      exam: true,
      subject: true,
      topic: true,
      subTopic: true,
      outcomes: { include: { learningOutcome: true } },
      questions: {
        include: {
          options: true,
        },
        orderBy: { number: "asc" },
      },
      comments: {
        where: { status: "PUBLISHED" },
        include: {
          user: { include: { profile: true } },
          likes: true,
        },
        orderBy: { createdAt: "desc" },
      },
      videos: true,
      favorites: userId ? { where: { userId } } : undefined,
      progress: userId ? { where: { userId } } : undefined,
    },
  });

  return pdf;
}

export async function getQuestionModeData(slug: string, userId: string) {
  const pdf = await getPdfDetail(slug, userId);
  if (!pdf) return null;

  const attempts = await db.questionAttempt.findMany({
    where: {
      userId,
      questionId: { in: pdf.questions.map((question) => question.id) },
    },
    orderBy: { createdAt: "desc" },
  });

  return {
    pdf,
    attempts,
  };
}

export async function getDailyQuestion(examType: ExamType, userId: string) {
  const today = startOfDay(new Date());
  const question = await db.dailyQuestion.findFirst({
    where: {
      exam: { type: examType },
      publishedFor: { gte: today },
      isActive: true,
    },
    include: {
      answers: true,
      exam: true,
    },
    orderBy: { publishedFor: "asc" },
  });

  if (!question) return null;

  const myAnswer = question.answers.find((answer) => answer.userId === userId) ?? null;
  const optionStats = ["A", "B", "C", "D", "E"].map((option) => {
    const count = question.answers.filter((answer) => answer.selectedOption === option).length;
    const ratio = question.answers.length ? (count / question.answers.length) * 100 : 0;
    return { option, count, ratio };
  });

  return {
    question,
    myAnswer,
    optionStats,
  };
}

export async function getFlashcards(userId: string, examType?: ExamType) {
  const favorites = await db.favorite.findMany({
    where: {
      userId,
      type: FavoriteType.FLASHCARD,
    },
  });

  const cards = await db.flashcard.findMany({
    where: {
      status: "PUBLISHED",
      exam: examType ? { type: examType } : undefined,
    },
    include: { exam: true, topic: true },
    orderBy: { createdAt: "desc" },
  });

  return cards.map((card) => ({
    ...card,
    isFavorite: favorites.some((favorite) => favorite.flashcardId === card.id),
  }));
}

export async function getLeaderboard(examType?: ExamType, periodDays = 7) {
  const users = await db.user.findMany({
    where: {
      role: "STUDENT",
      profile: examType ? { is: { examType } } : undefined,
    },
    include: {
      profile: true,
      questionAttempts: {
        where: {
          question: examType ? { exam: { type: examType } } : undefined,
          createdAt: { gte: subDays(new Date(), periodDays) },
        },
      },
    },
  });

  return users
    .map((user) => {
      const solved = user.questionAttempts.length;
      const correct = user.questionAttempts.filter((attempt) => attempt.isCorrect).length;
      const successRate = solved ? (correct / solved) * 100 : 0;
      return {
        id: user.id,
        username: user.profile?.username ?? "Anonim",
        examType: user.profile?.examType,
        solved,
        successRate,
      };
    })
    .sort((a, b) => b.solved - a.solved || b.successRate - a.successRate);
}

export async function getProgressData(userId: string) {
  const [mockExams, topicStats, wrongQuestions, laterQuestions, badges, netRecords, streakDays, streakDaysTotal] = await Promise.all([
    db.mockExam.findMany({ where: { userId }, include: { exam: true }, orderBy: { createdAt: "asc" } }),
    db.userTopicStat.findMany({
      where: { userId },
      include: {
        topic: true,
      },
      orderBy: { successRate: "asc" },
    }),
    db.savedQuestion.findMany({
      where: { userId, type: SavedQuestionType.WRONG },
      include: {
        question: {
          include: {
            pdf: true,
            topic: true,
            options: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
    db.savedQuestion.findMany({
      where: { userId, type: SavedQuestionType.LATER },
      include: {
        question: {
          include: {
            pdf: true,
            topic: true,
            options: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
    db.userBadge.findMany({
      where: { userId },
      include: { badge: true },
      orderBy: { earnedAt: "desc" },
    }),
    db.netRecord.findMany({
      where: { userId },
      include: { exam: true },
      orderBy: { createdAt: "desc" },
    }),
    db.streakDay.findMany({
      where: {
        userId,
        date: { gte: subDays(startOfDay(new Date()), 13) },
      },
      orderBy: { date: "asc" },
    }),
    db.streakDay.count({
      where: { userId },
    }),
  ]);

  return {
    mockExams,
    topicStats,
    wrongQuestions,
    laterQuestions,
    badges,
    netRecords,
    streakDays,
    streakDaysTotal,
  };
}

export async function getFavoritesData(userId: string) {
  return db.favorite.findMany({
    where: { userId },
    include: {
      pdf: { include: { topic: true, exam: true, subject: true } },
      question: { include: { pdf: true, topic: true, options: true } },
      flashcard: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function getAdminOverview() {
  const [
    totalUsers,
    activeUsers,
    totalPdfs,
    totalQuestions,
    weeklySolutions,
    totalPdfViews,
    totalVideoViews,
    totalComments,
    popularPdfs,
    difficultQuestions,
    pendingComments,
  ] = await Promise.all([
    db.user.count({ where: { role: "STUDENT" } }),
    db.user.count({ where: { role: "STUDENT", isActive: true, isBanned: false } }),
    db.pdfResource.count(),
    db.question.count(),
    db.questionAttempt.count({ where: { createdAt: { gte: subDays(new Date(), 7) } } }),
    db.pdfView.count(),
    db.videoView.count(),
    db.comment.count(),
    db.pdfResource.findMany({
      take: 5,
      include: { topic: true, subject: true, exam: true },
      orderBy: [{ viewCount: "desc" }, { completionCount: "desc" }],
    }),
    db.question.findMany({
      take: 5,
      include: { pdf: true, topic: true },
      orderBy: { wrongCount: "desc" },
    }),
    db.comment.findMany({
      where: { status: { in: ["PENDING", "HIDDEN"] } },
      take: 6,
      include: { user: { include: { profile: true } }, pdf: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return {
    totals: {
      totalUsers,
      activeUsers,
      totalPdfs,
      totalQuestions,
      weeklySolutions,
      totalPdfViews,
      totalVideoViews,
      totalComments,
    },
    popularPdfs,
    difficultQuestions,
    pendingComments,
  };
}

export async function getLandingPageData() {
  const [exams, featuredPdfs, latestPdfs] = await Promise.all([
    db.exam.findMany({
      include: {
        subjects: {
          include: {
            topics: {
              orderBy: { name: "asc" },
              take: 3,
            },
          },
        },
        pdfs: {
          where: { status: "PUBLISHED" },
        },
      },
      orderBy: { name: "asc" },
    }),
    db.pdfResource.findMany({
      where: { status: "PUBLISHED" },
      include: {
        exam: true,
        subject: true,
        topic: true,
      },
      orderBy: [{ completionCount: "desc" }, { publishedAt: "desc" }],
      take: 3,
    }),
    db.pdfResource.findMany({
      where: { status: "PUBLISHED" },
      include: {
        exam: true,
        subject: true,
        topic: true,
      },
      orderBy: { publishedAt: "desc" },
      take: 4,
    }),
  ]);

  return {
    exams: exams
      .map((exam) => ({
        ...exam,
        publishedPdfCount: exam.pdfs.length,
        highlightedTopics: exam.subjects.flatMap((subject) => subject.topics).slice(0, 3),
      }))
      .sort((a, b) => ["LGS", "TYT", "AYT"].indexOf(a.type) - ["LGS", "TYT", "AYT"].indexOf(b.type)),
    featuredPdfs,
    latestPdfs,
  };
}

function withPercentages<T extends { questionCount: number }>(items: T[]) {
  const total = items.reduce((sum, item) => sum + item.questionCount, 0);

  return {
    total,
    items: items.map((item) => ({
      ...item,
      percentage: total ? Math.round((item.questionCount / total) * 100) : 0,
    })),
  };
}

export async function getExamDistributionData(examType: ExamType) {
  const exam = await db.exam.findUnique({
    where: { type: examType },
    include: {
      subjects: {
        include: {
          _count: { select: { questions: true } },
          topics: {
            include: {
              _count: { select: { questions: true } },
            },
          },
        },
      },
    },
  });

  if (!exam) {
    return {
      exam: null,
      sections: { total: 0, items: [] as Array<{ id: string; label: string; questionCount: number; percentage: number; platformCount?: number }> },
      topics: { total: 0, items: [] as Array<{ id: string; label: string; questionCount: number; percentage: number; platformCount?: number }> },
    };
  }

  const distributions = await db.examDistribution.findMany({
    where: { examId: exam.id },
    include: {
      subject: true,
      topic: true,
    },
    orderBy: [{ kind: "asc" }, { sortOrder: "asc" }, { label: "asc" }],
  });

  const sectionRows = distributions.filter((item) => item.kind === "EXAM_SECTION");
  const topicRows = distributions.filter((item) => item.kind === "TOPIC");

  const platformTopicCounts = new Map(
    exam.subjects.flatMap((subject) => subject.topics).map((topic) => [topic.id, topic._count.questions]),
  );

  const sections = withPercentages(
    sectionRows.map((item) => ({
      id: item.id,
      label: item.label,
      questionCount: item.questionCount,
      platformCount: item.subjectId
        ? exam.subjects.find((subject) => subject.id === item.subjectId)?._count.questions
        : undefined,
    })),
  );

  const topics = withPercentages(
    topicRows.map((item) => ({
      id: item.id,
      label: item.label,
      questionCount: item.questionCount,
      platformCount: item.topicId ? platformTopicCounts.get(item.topicId) ?? 0 : undefined,
    })),
  );

  return { exam, sections, topics };
}
