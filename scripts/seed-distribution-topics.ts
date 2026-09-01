import { ExamType, PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type TopicSeed = {
  examType: ExamType;
  subjectSlug: string;
  name: string;
  slug: string;
  questionCount: number;
  sortOrder: number;
};

const topicSeeds: TopicSeed[] = [
  { examType: ExamType.AYT, subjectSlug: "matematik", name: "İntegral", slug: "integral", questionCount: 8, sortOrder: 2 },
  { examType: ExamType.AYT, subjectSlug: "matematik", name: "Limit", slug: "limit", questionCount: 6, sortOrder: 3 },
  { examType: ExamType.AYT, subjectSlug: "matematik", name: "Trigonometri", slug: "trigonometri", questionCount: 7, sortOrder: 4 },
  { examType: ExamType.AYT, subjectSlug: "matematik", name: "Logaritma", slug: "logaritma", questionCount: 5, sortOrder: 5 },
  { examType: ExamType.TYT, subjectSlug: "matematik", name: "Fonksiyonlar", slug: "fonksiyonlar", questionCount: 7, sortOrder: 3 },
  { examType: ExamType.TYT, subjectSlug: "matematik", name: "Denklemler", slug: "denklemler", questionCount: 6, sortOrder: 4 },
  { examType: ExamType.LGS, subjectSlug: "matematik", name: "Veri Analizi", slug: "veri-analizi", questionCount: 4, sortOrder: 2 },
];

async function main() {
  for (const seed of topicSeeds) {
    const exam = await prisma.exam.findUnique({ where: { type: seed.examType } });
    if (!exam) continue;

    const subject = await prisma.subject.findFirst({
      where: { examId: exam.id, slug: seed.subjectSlug },
    });
    if (!subject) continue;

    const topic =
      (await prisma.topic.findFirst({ where: { subjectId: subject.id, slug: seed.slug } })) ??
      (await prisma.topic.create({
        data: { subjectId: subject.id, name: seed.name, slug: seed.slug },
      }));

    const existing = await prisma.examDistribution.findFirst({
      where: { examId: exam.id, kind: "TOPIC", label: seed.name },
    });

    if (!existing) {
      await prisma.examDistribution.create({
        data: {
          examId: exam.id,
          kind: "TOPIC",
          label: seed.name,
          questionCount: seed.questionCount,
          sortOrder: seed.sortOrder,
          topicId: topic.id,
        },
      });
      console.log(`+ ${seed.examType} / ${seed.name}`);
    } else {
      console.log(`= ${seed.examType} / ${seed.name} (zaten var)`);
    }
  }

  const aytExam = await prisma.exam.findUnique({ where: { type: ExamType.AYT } });
  if (aytExam) {
    const turev = await prisma.examDistribution.findFirst({
      where: { examId: aytExam.id, kind: "TOPIC", label: "Türev" },
    });
    if (turev && turev.questionCount === 14) {
      await prisma.examDistribution.update({
        where: { id: turev.id },
        data: { questionCount: 10 },
      });
      console.log("~ AYT / Türev soru sayısı 10 olarak güncellendi");
    }
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
