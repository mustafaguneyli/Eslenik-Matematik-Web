import {
  ActivityType,
  CommentStatus,
  ContentStatus,
  Difficulty,
  ExamType,
  FavoriteType,
  NotificationType,
  PrismaClient,
  SavedQuestionType,
  UserRole,
} from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  await prisma.commentLike.deleteMany();
  await prisma.comment.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.savedQuestion.deleteMany();
  await prisma.dailyQuestionAnswer.deleteMany();
  await prisma.questionAttempt.deleteMany();
  await prisma.userBadge.deleteMany();
  await prisma.badge.deleteMany();
  await prisma.flashcard.deleteMany();
  await prisma.videoView.deleteMany();
  await prisma.video.deleteMany();
  await prisma.pdfView.deleteMany();
  await prisma.userPdfProgress.deleteMany();
  await prisma.userTopicStat.deleteMany();
  await prisma.streakDay.deleteMany();
  await prisma.activityLog.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.netRecord.deleteMany();
  await prisma.mockExam.deleteMany();
  await prisma.questionLearningOutcome.deleteMany();
  await prisma.pdfLearningOutcome.deleteMany();
  await prisma.questionOption.deleteMany();
  await prisma.question.deleteMany();
  await prisma.pdfResource.deleteMany();
  await prisma.learningOutcome.deleteMany();
  await prisma.subTopic.deleteMany();
  await prisma.topic.deleteMany();
  await prisma.subject.deleteMany();
  await prisma.dailyQuestion.deleteMany();
  await prisma.examDistribution.deleteMany();
  await prisma.exam.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.user.deleteMany();

  const adminPassword = await bcrypt.hash("admin1234", 10);
  const studentPassword = await bcrypt.hash("demo1234", 10);

  const [lgsExam, tytExam, aytExam] = await Promise.all([
    prisma.exam.create({
      data: {
        type: ExamType.LGS,
        name: "LGS Matematik",
        slug: "lgs",
        description: "Ortaokul öğrencileri için soru odaklı dijital çalışma alanı.",
      },
    }),
    prisma.exam.create({
      data: {
        type: ExamType.TYT,
        name: "TYT Matematik",
        slug: "tyt",
        description: "TYT matematik ve geometri çalışmaları için hızlı tekrar ve soru çözüm merkezi.",
      },
    }),
    prisma.exam.create({
      data: {
        type: ExamType.AYT,
        name: "AYT Matematik",
        slug: "ayt",
        description: "AYT için ileri seviye matematik, analiz ve geometri platformu.",
      },
    }),
  ]);

  const [lgsMath, tytMath, aytMath] = await Promise.all([
    prisma.subject.create({ data: { examId: lgsExam.id, name: "Matematik", slug: "matematik" } }),
    prisma.subject.create({ data: { examId: tytExam.id, name: "Matematik", slug: "matematik" } }),
    prisma.subject.create({ data: { examId: aytExam.id, name: "Matematik", slug: "matematik" } }),
  ]);

  const [problems, triangles, derivative, factors, integral, limit, trigonometry, logarithm, functions, equations, dataInterpretation] =
    await Promise.all([
    prisma.topic.create({ data: { subjectId: tytMath.id, name: "Problemler", slug: "problemler" } }),
    prisma.topic.create({ data: { subjectId: tytMath.id, name: "Üçgenler", slug: "ucgenler" } }),
    prisma.topic.create({ data: { subjectId: aytMath.id, name: "Türev", slug: "turev" } }),
    prisma.topic.create({ data: { subjectId: lgsMath.id, name: "Çarpanlar ve Katlar", slug: "carpanlar-ve-katlar" } }),
    prisma.topic.create({ data: { subjectId: aytMath.id, name: "İntegral", slug: "integral" } }),
    prisma.topic.create({ data: { subjectId: aytMath.id, name: "Limit", slug: "limit" } }),
    prisma.topic.create({ data: { subjectId: aytMath.id, name: "Trigonometri", slug: "trigonometri" } }),
    prisma.topic.create({ data: { subjectId: aytMath.id, name: "Logaritma", slug: "logaritma" } }),
    prisma.topic.create({ data: { subjectId: tytMath.id, name: "Fonksiyonlar", slug: "fonksiyonlar" } }),
    prisma.topic.create({ data: { subjectId: tytMath.id, name: "Denklemler", slug: "denklemler" } }),
    prisma.topic.create({ data: { subjectId: lgsMath.id, name: "Veri Analizi", slug: "veri-analizi" } }),
  ]);

  const [ageProblems, derivativeApps] = await Promise.all([
    prisma.subTopic.create({ data: { topicId: problems.id, name: "Yaş Problemleri", slug: "yas-problemleri" } }),
    prisma.subTopic.create({ data: { topicId: derivative.id, name: "Türevin Uygulamaları", slug: "turevin-uygulamalari" } }),
  ]);

  await prisma.subTopic.create({ data: { topicId: triangles.id, name: "Benzerlik", slug: "benzerlik" } });

  await prisma.examDistribution.createMany({
    data: [
      { examId: tytExam.id, kind: "EXAM_SECTION", label: "Temel Matematik", questionCount: 30, sortOrder: 1, subjectId: tytMath.id },
      { examId: tytExam.id, kind: "EXAM_SECTION", label: "Geometri", questionCount: 10, sortOrder: 2 },
      { examId: tytExam.id, kind: "TOPIC", label: "Problemler", questionCount: 12, sortOrder: 1, topicId: problems.id },
      { examId: tytExam.id, kind: "TOPIC", label: "Üçgenler", questionCount: 8, sortOrder: 2, topicId: triangles.id },
      { examId: tytExam.id, kind: "TOPIC", label: "Fonksiyonlar", questionCount: 7, sortOrder: 3, topicId: functions.id },
      { examId: tytExam.id, kind: "TOPIC", label: "Denklemler", questionCount: 6, sortOrder: 4, topicId: equations.id },
      { examId: aytExam.id, kind: "EXAM_SECTION", label: "İleri Matematik", questionCount: 30, sortOrder: 1, subjectId: aytMath.id },
      { examId: aytExam.id, kind: "EXAM_SECTION", label: "Geometri", questionCount: 10, sortOrder: 2 },
      { examId: aytExam.id, kind: "TOPIC", label: "Türev", questionCount: 10, sortOrder: 1, topicId: derivative.id },
      { examId: aytExam.id, kind: "TOPIC", label: "İntegral", questionCount: 8, sortOrder: 2, topicId: integral.id },
      { examId: aytExam.id, kind: "TOPIC", label: "Limit", questionCount: 6, sortOrder: 3, topicId: limit.id },
      { examId: aytExam.id, kind: "TOPIC", label: "Trigonometri", questionCount: 7, sortOrder: 4, topicId: trigonometry.id },
      { examId: aytExam.id, kind: "TOPIC", label: "Logaritma", questionCount: 5, sortOrder: 5, topicId: logarithm.id },
      { examId: lgsExam.id, kind: "EXAM_SECTION", label: "Matematik", questionCount: 20, sortOrder: 1, subjectId: lgsMath.id },
      { examId: lgsExam.id, kind: "TOPIC", label: "Çarpanlar ve Katlar", questionCount: 6, sortOrder: 1, topicId: factors.id },
      { examId: lgsExam.id, kind: "TOPIC", label: "Veri Analizi", questionCount: 4, sortOrder: 2, topicId: dataInterpretation.id },
    ],
  });

  const [outcome1, outcome2, outcome3] = await Promise.all([
    prisma.learningOutcome.create({
      data: {
        code: "MEB-TYT-PROB-01",
        title: "Problemlerde denklem kurar ve çözüm üretir.",
      },
    }),
    prisma.learningOutcome.create({
      data: {
        code: "MEB-AYT-DER-03",
        title: "Türev ile maksimum-minimum problemlerini yorumlar.",
      },
    }),
    prisma.learningOutcome.create({
      data: {
        code: "MEB-LGS-FAKT-02",
        title: "Çarpanlar ve katlar ilişkisini sayı problemlerinde kullanır.",
      },
    }),
  ]);

  const admin = await prisma.user.create({
    data: {
      email: "admin@mathflow.dev",
      passwordHash: adminPassword,
      role: UserRole.ADMIN,
      profile: {
        create: {
          username: "mathflow_admin",
          displayName: "MathFlow Admin",
          examType: ExamType.TYT,
          classLevel: "Kurucu",
        },
      },
    },
    include: { profile: true },
  });

  const student = await prisma.user.create({
    data: {
      email: "mustafa@mathflow.dev",
      passwordHash: studentPassword,
      role: UserRole.STUDENT,
      profile: {
        create: {
          username: "MathGenius",
          displayName: "Mustafa",
          examType: ExamType.TYT,
          classLevel: "12. Sınıf",
          streakCurrent: 12,
          streakBest: 21,
          totalSolved: 245,
          totalCorrect: 184,
          totalWrong: 61,
          totalVideoViews: 28,
          totalStudyMinutes: 525,
          targetDailyQuestions: 30,
        },
      },
    },
    include: { profile: true },
  });

  const [pdf1, pdf2, pdf3] = await Promise.all([
    prisma.pdfResource.create({
      data: {
        title: "TYT Matematik - Problemler 01",
        slug: "tyt-matematik-problemler-01",
        description: "Günlük çalışma hedefi için seçilmiş yeni nesil problem soruları.",
        coverImage: "/covers/tyt-problems.svg",
        pdfPath: "/pdfs/sample-math-set.pdf",
        questionCount: 4,
        difficulty: Difficulty.MEDIUM,
        viewCount: 14250,
        openCount: 8410,
        solveStartCount: 6241,
        completionCount: 4812,
        favoriteCount: 815,
        commentCount: 82,
        averageSuccessRate: 67,
        averageCompletionMinutes: 37,
        status: ContentStatus.PUBLISHED,
        publishedAt: new Date("2026-08-15"),
        examId: tytExam.id,
        subjectId: tytMath.id,
        topicId: problems.id,
        subTopicId: ageProblems.id,
        youtubeUrl: "https://www.youtube.com/watch?v=2eVgJ1bP4F8",
        answerKey: "1:B,2:C,3:A,4:E",
        downloadEnabled: true,
        outcomes: { create: [{ learningOutcomeId: outcome1.id }] },
      },
    }),
    prisma.pdfResource.create({
      data: {
        title: "AYT Matematik - Türev Uygulamaları",
        slug: "ayt-matematik-turev-uygulamalari",
        description: "Grafik yorumlama, maksimum-minimum ve türev uygulama seti.",
        coverImage: "/covers/ayt-derivative.svg",
        pdfPath: "/pdfs/sample-math-set.pdf",
        questionCount: 3,
        difficulty: Difficulty.HARD,
        viewCount: 9280,
        openCount: 6110,
        solveStartCount: 4500,
        completionCount: 3184,
        favoriteCount: 402,
        commentCount: 37,
        averageSuccessRate: 54,
        averageCompletionMinutes: 41,
        status: ContentStatus.PUBLISHED,
        publishedAt: new Date("2026-08-14"),
        examId: aytExam.id,
        subjectId: aytMath.id,
        topicId: derivative.id,
        subTopicId: derivativeApps.id,
        youtubeUrl: "https://www.youtube.com/watch?v=Go4n1Q5zvUk",
        answerKey: "1:C,2:A,3:D",
        outcomes: { create: [{ learningOutcomeId: outcome2.id }] },
      },
    }),
    prisma.pdfResource.create({
      data: {
        title: "LGS Matematik - Çarpanlar ve Katlar",
        slug: "lgs-matematik-carpanlar-ve-katlar",
        description: "LGS düzeyinde temel ama puan getirici tarama seti.",
        coverImage: "/covers/lgs-factors.svg",
        pdfPath: "/pdfs/sample-math-set.pdf",
        questionCount: 3,
        difficulty: Difficulty.EASY,
        viewCount: 6840,
        openCount: 4210,
        solveStartCount: 3400,
        completionCount: 2800,
        favoriteCount: 120,
        commentCount: 18,
        averageSuccessRate: 78,
        averageCompletionMinutes: 23,
        status: ContentStatus.PUBLISHED,
        publishedAt: new Date("2026-08-13"),
        examId: lgsExam.id,
        subjectId: lgsMath.id,
        topicId: factors.id,
        youtubeUrl: "https://www.youtube.com/watch?v=ytq9tF5FfJQ",
        answerKey: "1:D,2:B,3:C",
        outcomes: { create: [{ learningOutcomeId: outcome3.id }] },
      },
    }),
  ]);

  const [q1, q2, q3, q4, q5] = await Promise.all([
    prisma.question.create({
      data: {
        pdfId: pdf1.id,
        number: 1,
        content: "Ali, babasından 24 yaş küçüktür. 6 yıl sonra yaşlarının toplamı 54 olacağına göre Ali bugün kaç yaşındadır?",
        difficulty: Difficulty.MEDIUM,
        examId: tytExam.id,
        subjectId: tytMath.id,
        topicId: problems.id,
        subTopicId: ageProblems.id,
        correctOption: "B",
        explanation: "Ali'ye x dersek baba x+24 olur. 6 yıl sonra toplamları 54 ise 2x+36=54, x=9.",
        videoUrl: "https://www.youtube.com/watch?v=2eVgJ1bP4F8",
        options: {
          create: [
            { key: "A", text: "8" },
            { key: "B", text: "9" },
            { key: "C", text: "10" },
            { key: "D", text: "11" },
            { key: "E", text: "12" },
          ],
        },
        outcomes: { create: [{ learningOutcomeId: outcome1.id }] },
      },
    }),
    prisma.question.create({
      data: {
        pdfId: pdf1.id,
        number: 2,
        content: "Bir sınıftaki kızların sayısı erkeklerin sayısının 2 katından 3 fazladır. Toplam 39 öğrenci olduğuna göre kız öğrenci sayısı kaçtır?",
        difficulty: Difficulty.MEDIUM,
        examId: tytExam.id,
        subjectId: tytMath.id,
        topicId: problems.id,
        subTopicId: ageProblems.id,
        correctOption: "C",
        explanation: "Erkek x ise kız 2x+3 olur. 3x+3 = 39 ise x = 12, kız = 27.",
        videoUrl: "https://www.youtube.com/watch?v=2eVgJ1bP4F8",
        options: {
          create: [
            { key: "A", text: "21" },
            { key: "B", text: "24" },
            { key: "C", text: "27" },
            { key: "D", text: "30" },
            { key: "E", text: "33" },
          ],
        },
        outcomes: { create: [{ learningOutcomeId: outcome1.id }] },
      },
    }),
    prisma.question.create({
      data: {
        pdfId: pdf2.id,
        number: 1,
        content: "Şekilde grafiği verilen y = f(x) fonksiyonunun x = 2 noktasındaki teğeti d doğrusudur. Buna göre d doğrusunun eğimi kaçtır?",
        latex: "f(x)=x^3-3x^2+2",
        difficulty: Difficulty.HARD,
        examId: aytExam.id,
        subjectId: aytMath.id,
        topicId: derivative.id,
        subTopicId: derivativeApps.id,
        correctOption: "C",
        explanation: "f'(x)=3x^2-6x. x=2 için f'(2)=0 bulunur, teğet yataydır.",
        videoUrl: "https://www.youtube.com/watch?v=Go4n1Q5zvUk",
        options: {
          create: [
            { key: "A", text: "-2" },
            { key: "B", text: "-1" },
            { key: "C", text: "0" },
            { key: "D", text: "1" },
            { key: "E", text: "2" },
          ],
        },
        outcomes: { create: [{ learningOutcomeId: outcome2.id }] },
      },
    }),
    prisma.question.create({
      data: {
        pdfId: pdf2.id,
        number: 2,
        content: "f(x) = sin(2x) + cos(x) fonksiyonunun [0, π] aralığındaki maksimum değeri kaçtır?",
        difficulty: Difficulty.HARD,
        examId: aytExam.id,
        subjectId: aytMath.id,
        topicId: derivative.id,
        subTopicId: derivativeApps.id,
        correctOption: "A",
        explanation: "Kritik noktalarda türev ve trigonometrik dönüşümler kullanıldığında maksimum 2 olur.",
        videoUrl: "https://www.youtube.com/watch?v=Go4n1Q5zvUk",
        options: {
          create: [
            { key: "A", text: "2" },
            { key: "B", text: "1 + √2/2" },
            { key: "C", text: "3/2" },
            { key: "D", text: "√3" },
            { key: "E", text: "1" },
          ],
        },
        outcomes: { create: [{ learningOutcomeId: outcome2.id }] },
      },
    }),
    prisma.question.create({
      data: {
        pdfId: pdf3.id,
        number: 1,
        content: "24 ve 36 sayılarının en büyük ortak böleni kaçtır?",
        difficulty: Difficulty.EASY,
        examId: lgsExam.id,
        subjectId: lgsMath.id,
        topicId: factors.id,
        correctOption: "D",
        explanation: "24 = 2^3·3 ve 36 = 2^2·3^2 olduğundan EBOB = 2^2·3 = 12.",
        videoUrl: "https://www.youtube.com/watch?v=ytq9tF5FfJQ",
        options: {
          create: [
            { key: "A", text: "4" },
            { key: "B", text: "6" },
            { key: "C", text: "8" },
            { key: "D", text: "12" },
            { key: "E", text: "18" },
          ],
        },
        outcomes: { create: [{ learningOutcomeId: outcome3.id }] },
      },
    }),
  ]);

  const [video1, video2] = await Promise.all([
    prisma.video.create({
      data: {
        title: "TYT Problemler 01 Genel Çözüm",
        url: "https://www.youtube.com/watch?v=2eVgJ1bP4F8",
        description: "Tüm setin adım adım anlatıldığı video çözüm.",
        pdfId: pdf1.id,
        questionId: q1.id,
        viewCount: 1204,
      },
    }),
    prisma.video.create({
      data: {
        title: "AYT Türev Uygulamaları - Q1 Çözüm",
        url: "https://www.youtube.com/watch?v=Go4n1Q5zvUk",
        description: "Grafik ve türev yorumu.",
        pdfId: pdf2.id,
        questionId: q3.id,
        viewCount: 845,
      },
    }),
  ]);

  const [firstBadge, streakBadge, geometryBadge, derivativeBadge] = await Promise.all([
    prisma.badge.create({
      data: { name: "İlk Adım", slug: "ilk-adim", description: "İlk 10 sorunu çözdün.", icon: "🏆", conditionType: "solved", conditionValue: 10 },
    }),
    prisma.badge.create({
      data: { name: "İstikrar Makinesi", slug: "istikrar-makinesi", description: "7 günlük seri yaptın.", icon: "🔥", conditionType: "streak", conditionValue: 7 },
    }),
    prisma.badge.create({
      data: { name: "Geometri Ustası", slug: "geometri-ustasi", description: "100 geometri sorusu çözdün.", icon: "📐", conditionType: "topic", conditionValue: 100 },
    }),
    prisma.badge.create({
      data: { name: "Türev Bükücü", slug: "turev-bukucu", description: "100 türev sorusu çözdün.", icon: "📈", conditionType: "topic", conditionValue: 100 },
    }),
  ]);

  await prisma.userBadge.createMany({
    data: [
      { userId: student.id, badgeId: firstBadge.id },
      { userId: student.id, badgeId: streakBadge.id },
      { userId: student.id, badgeId: geometryBadge.id },
      { userId: student.id, badgeId: derivativeBadge.id },
    ],
  });

  await prisma.flashcard.createMany({
    data: [
      {
        title: "Sin(a+b) = ?",
        front: "sin(a+b) = ?",
        back: "sin(a+b) = sin(a)cos(b) + cos(a)sin(b)",
        category: "Trigonometri",
        examId: aytExam.id,
        topicId: derivative.id,
      },
      {
        title: "EBOB x EKOK",
        front: "İki doğal sayı için EBOB x EKOK = ?",
        back: "Sayıların çarpımı",
        category: "LGS Formülleri",
        examId: lgsExam.id,
      },
      {
        title: "Yaş Problemleri",
        front: "Yaş problemlerinde sabit kalan değer nedir?",
        back: "İki kişinin yaş farkı sabittir.",
        category: "Problemler",
        examId: tytExam.id,
        topicId: problems.id,
      },
    ],
  });

  await prisma.dailyQuestion.createMany({
    data: [
      {
        examId: tytExam.id,
        questionText: "Bir işçi bir işi tek başına 12 günde, diğeri 18 günde bitiriyor. Birlikte kaç günde bitirirler?",
        optionA: "6",
        optionB: "7,2",
        optionC: "8",
        optionD: "9",
        optionE: "10",
        correctOption: "B",
        publishedFor: new Date("2026-08-20T07:00:00.000Z"),
        videoUrl: "https://www.youtube.com/watch?v=2eVgJ1bP4F8",
      },
      {
        examId: aytExam.id,
        questionText: "f(x)=x^2-4x+7 fonksiyonunun minimum değeri kaçtır?",
        optionA: "1",
        optionB: "2",
        optionC: "3",
        optionD: "4",
        optionE: "5",
        correctOption: "C",
        publishedFor: new Date("2026-08-20T07:00:01.000Z"),
        videoUrl: "https://www.youtube.com/watch?v=Go4n1Q5zvUk",
      },
      {
        examId: lgsExam.id,
        questionText: "48 ve 60 sayılarının EBOB'u kaçtır?",
        optionA: "6",
        optionB: "8",
        optionC: "10",
        optionD: "12",
        optionE: "15",
        correctOption: "D",
        publishedFor: new Date("2026-08-20T07:00:02.000Z"),
        videoUrl: "https://www.youtube.com/watch?v=ytq9tF5FfJQ",
      },
    ],
  });

  await prisma.comment.createMany({
    data: [
      {
        pdfId: pdf1.id,
        userId: student.id,
        content: "Son sorular biraz zorladı ama çözüm videosu çok netti. Teşekkürler.",
        status: CommentStatus.PUBLISHED,
        likeCount: 12,
      },
      {
        pdfId: pdf2.id,
        userId: student.id,
        content: "4. soru gerçekten türevin geometrik yorumunu oturttu.",
        status: CommentStatus.PENDING,
        likeCount: 4,
      },
    ],
  });

  await prisma.favorite.createMany({
    data: [
      { userId: student.id, type: FavoriteType.PDF, pdfId: pdf1.id },
      { userId: student.id, type: FavoriteType.QUESTION, questionId: q3.id },
    ],
  });

  await prisma.savedQuestion.createMany({
    data: [
      { userId: student.id, questionId: q3.id, type: SavedQuestionType.LATER },
      { userId: student.id, questionId: q4.id, type: SavedQuestionType.WRONG },
    ],
  });

  await prisma.questionAttempt.createMany({
    data: [
      { userId: student.id, questionId: q1.id, selectedOption: "B", isCorrect: true, timeSpentSeconds: 95 },
      { userId: student.id, questionId: q2.id, selectedOption: "C", isCorrect: true, timeSpentSeconds: 130 },
      { userId: student.id, questionId: q3.id, selectedOption: "D", isCorrect: false, timeSpentSeconds: 165 },
      { userId: student.id, questionId: q4.id, selectedOption: "A", isCorrect: true, timeSpentSeconds: 205 },
      { userId: student.id, questionId: q5.id, selectedOption: "C", isCorrect: false, timeSpentSeconds: 80 },
    ],
  });

  await prisma.userPdfProgress.create({
    data: {
      userId: student.id,
      pdfId: pdf1.id,
      currentQuestion: 3,
      completedQuestions: 2,
      correctAnswers: 2,
      wrongAnswers: 0,
      isCompleted: false,
    },
  });

  await prisma.userTopicStat.createMany({
    data: [
      { userId: student.id, topicId: problems.id, solvedCount: 80, correctCount: 66, wrongCount: 14, successRate: 82 },
      { userId: student.id, topicId: derivative.id, solvedCount: 45, correctCount: 24, wrongCount: 21, successRate: 53 },
      { userId: student.id, topicId: triangles.id, solvedCount: 60, correctCount: 41, wrongCount: 19, successRate: 68 },
    ],
  });

  await prisma.mockExam.createMany({
    data: [
      { userId: student.id, examId: tytExam.id, title: "Özdebir Türkiye Geneli", mathematicsNet: 31.25, turkishNet: 34.5, socialNet: 16.25, scienceNet: 14.75, totalNet: 96.75, createdAt: new Date("2026-08-01") },
      { userId: student.id, examId: tytExam.id, title: "Bilgi Sarmal 3'lü Deneme", mathematicsNet: 25.0, turkishNet: 28.25, socialNet: 8.5, scienceNet: 6.25, totalNet: 68, createdAt: new Date("2026-08-10") },
      { userId: student.id, examId: aytExam.id, title: "3D Yayınları Kurumsal", mathematicsNet: 45.25, totalNet: 45.25, createdAt: new Date("2026-08-17") },
    ],
  });

  await prisma.netRecord.createMany({
    data: [
      { userId: student.id, examId: tytExam.id, section: "Matematik", correct: 32, wrong: 3, blank: 5, net: 31.25 },
      { userId: student.id, examId: lgsExam.id, section: "Matematik", correct: 16, wrong: 2, blank: 2, net: 15.5 },
    ],
  });

  await prisma.notification.createMany({
    data: [
      { userId: student.id, title: "Yeni TYT Problemler PDF'si yayınlandı.", message: "Problemler konusundaki yeni soru seti bugün eklendi.", type: NotificationType.CONTENT },
      { userId: student.id, title: "12 günlük serini kaybetme.", message: "Bugünkü hedefin için 12 soru daha çözersen seri devam edecek.", type: NotificationType.STREAK },
      { userId: student.id, title: "Yeni bir rozet kazandın!", message: "Türev Bükücü rozetini hesabına ekledik.", type: NotificationType.BADGE },
    ],
  });

  const streakDates = Array.from({ length: 6 }, (_, index) => {
    const date = new Date("2026-08-15T00:00:00.000Z");
    date.setUTCDate(date.getUTCDate() + index);
    return date;
  });

  await prisma.streakDay.createMany({
    data: streakDates.map((date, index) => ({
      userId: student.id,
      date,
      qualifyingActions: index === 5 ? 3 : 1,
    })),
  });

  await prisma.pdfView.createMany({
    data: [
      { userId: student.id, pdfId: pdf1.id, durationSeconds: 910 },
      { userId: student.id, pdfId: pdf2.id, durationSeconds: 760 },
    ],
  });

  await prisma.videoView.createMany({
    data: [
      { userId: student.id, videoId: video1.id, durationSeconds: 320 },
      { userId: student.id, videoId: video2.id, durationSeconds: 210 },
    ],
  });

  await prisma.activityLog.createMany({
    data: [
      { userId: student.id, type: ActivityType.PDF_VIEW, entityType: "pdf", entityId: pdf1.id, description: "Problemler seti görüntülendi." },
      { userId: student.id, type: ActivityType.QUESTION_ATTEMPT, entityType: "question", entityId: q3.id, description: "Türev sorusunda yanlış cevap." },
      { userId: student.id, type: ActivityType.VIDEO_VIEW, entityType: "video", entityId: video1.id, description: "Video çözüm izlendi." },
    ],
  });

  console.log("Seed completed");
  console.log("Student login: mustafa@mathflow.dev / demo1234");
  console.log("Admin login: admin@mathflow.dev / admin1234");
  console.log("Admin id:", admin.id);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
