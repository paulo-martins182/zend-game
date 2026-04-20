import { and, asc, desc, eq } from "drizzle-orm";
import { courseEnrollmentsTable, coursesTable, db } from "@/server/db";

const defaultCourses = [
  {
    slug: "react-native-realm",
    title: "React Native Realm",
    description: "Construa interfaces, navegacao e animacoes em uma campanha pratica.",
    coverAssetKey: "citadel" as const,
    totalChapters: 6,
    totalLessons: 18,
    estimatedXpReward: 320,
  },
  {
    slug: "typescript-forge",
    title: "TypeScript Forge",
    description: "Domine tipagem, contratos e arquitetura segura para apps nativos.",
    coverAssetKey: "fortress" as const,
    totalChapters: 5,
    totalLessons: 15,
    estimatedXpReward: 260,
  },
  {
    slug: "ai-agent-outpost",
    title: "AI Agent Outpost",
    description: "Crie fluxos com agentes, automacoes e IA aplicada ao produto.",
    coverAssetKey: "outpost" as const,
    totalChapters: 4,
    totalLessons: 12,
    estimatedXpReward: 280,
  },
] as const;

let courseSeedPromise: Promise<void> | null = null;

export async function ensureCoursesSeeded() {
  if (!courseSeedPromise) {
    courseSeedPromise = db
      .insert(coursesTable)
      .values(defaultCourses.map((course) => ({ ...course })))
      .onConflictDoNothing({
        target: coursesTable.slug,
      })
      .then(() => undefined)
      .finally(() => {
        courseSeedPromise = null;
      });
  }

  await courseSeedPromise;
}

export async function getActiveEnrollment(userId: number) {
  await ensureCoursesSeeded();

  const enrollment = await db.query.courseEnrollmentsTable.findFirst({
    where: and(
      eq(courseEnrollmentsTable.userId, userId),
      eq(courseEnrollmentsTable.status, "active"),
    ),
    orderBy: [
      desc(courseEnrollmentsTable.lastAccessedAt),
      desc(courseEnrollmentsTable.updatedAt),
      desc(courseEnrollmentsTable.createdAt),
    ],
  });

  if (!enrollment) {
    return null;
  }

  const course = await db.query.coursesTable.findFirst({
    where: eq(coursesTable.id, enrollment.courseId),
    orderBy: asc(coursesTable.id),
  });

  if (!course) {
    return null;
  }

  return {
    course,
    enrollment,
  };
}

export async function getUserCourseContext(userId: number) {
  await ensureCoursesSeeded();

  const [activeEnrollment, createdCourses, enrollments] = await Promise.all([
    getActiveEnrollment(userId),
    db.query.coursesTable.findMany({
      where: eq(coursesTable.creatorUserId, userId),
      orderBy: asc(coursesTable.createdAt),
    }),
    db.query.courseEnrollmentsTable.findMany({
      where: eq(courseEnrollmentsTable.userId, userId),
      orderBy: desc(courseEnrollmentsTable.updatedAt),
    }),
  ]);

  return {
    activeEnrollment,
    createdCourses,
    enrollments,
  };
}
