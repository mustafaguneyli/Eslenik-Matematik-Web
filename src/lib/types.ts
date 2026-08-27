import type { Prisma } from "@prisma/client";

export type UserWithProfile = Prisma.UserGetPayload<{
  include: {
    profile: true;
    notifications: true;
  };
}>;

export type PdfResourceWithMeta = Prisma.PdfResourceGetPayload<{
  include: {
    exam: true;
    subject: true;
    topic: true;
    subTopic: true;
    outcomes: { include: { learningOutcome: true } };
    questions: {
      include: {
        options: true;
        outcomes: { include: { learningOutcome: true } };
      };
      orderBy: { number: "asc" };
    };
    comments: {
      include: {
        user: { include: { profile: true } };
      };
    };
  };
}>;
