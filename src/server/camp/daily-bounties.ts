import { getOpenAIApiKey, getOpenAIModel } from "@/server/db/env";
import type { CampDailyBounty, SelectCourse, SelectCourseEnrollment } from "@/server/db";

type ActiveEnrollmentContext =
  | {
      course: SelectCourse;
      enrollment: SelectCourseEnrollment;
    }
  | null;

type UserCourseContext = {
  activeEnrollment: ActiveEnrollmentContext;
  createdCourses: SelectCourse[];
  enrollments: SelectCourseEnrollment[];
};

type WindowInfo = {
  expiresAt: Date;
  key: string;
  startsAt: Date;
};

type BountyDraft = {
  rewardKind: "coins" | "xp";
  rewardValue: number;
  targetValue: number;
  taskType: CampDailyBounty["taskType"];
  title: string;
};

function getWindowInfo(now = new Date()): WindowInfo {
  const sixHoursMs = 6 * 60 * 60 * 1000;
  const bucketStart = Math.floor(now.getTime() / sixHoursMs) * sixHoursMs;
  const startsAt = new Date(bucketStart);
  const expiresAt = new Date(bucketStart + sixHoursMs);

  return {
    expiresAt,
    key: startsAt.toISOString(),
    startsAt,
  };
}

function getRewardVisualKey(kind: "coins" | "xp"): CampDailyBounty["rewardVisualKey"] {
  return kind === "coins" ? "coin" : "crystal";
}

function mapDraftToBounty(draft: BountyDraft, index: number): CampDailyBounty {
  return {
    completed: false,
    id: `${draft.taskType}-${index}-${draft.targetValue}`,
    rewardText: `${draft.rewardValue}`,
    rewardVisualKey: getRewardVisualKey(draft.rewardKind),
    targetValue: draft.targetValue,
    taskType: draft.taskType,
    title: draft.title,
  };
}

function getFallbackDrafts(context: UserCourseContext, windowKey: string): BountyDraft[] {
  const seed = windowKey.replace(/[-:.TZ]/g, "").slice(-4);

  if (context.activeEnrollment) {
    const { course, enrollment } = context.activeEnrollment;
    const chapterTarget = Math.min(course.totalChapters, Math.max(enrollment.currentChapter + 1, 2));
    const lessonTarget = Math.max(enrollment.completedLessons + 2, 2);
    const progressTarget = Math.min(100, Math.max(enrollment.progressPercent + 15, 20));

    return [
      {
        rewardKind: "xp",
        rewardValue: 50,
        targetValue: lessonTarget,
        taskType: "complete_lessons",
        title: `Complete ${lessonTarget} lessons em ${course.title}`,
      },
      {
        rewardKind: "xp",
        rewardValue: 80,
        targetValue: progressTarget,
        taskType: "reach_progress",
        title: `Leve ${course.title} ate ${progressTarget}%`,
      },
      {
        rewardKind: "coins",
        rewardValue: 35,
        targetValue: chapterTarget,
        taskType: "advance_chapter",
        title: `Alcance o capitulo ${chapterTarget}`,
      },
    ];
  }

  if (context.createdCourses.length > 0) {
    return [
      {
        rewardKind: "coins",
        rewardValue: 50,
        targetValue: context.createdCourses.length + 1,
        taskType: "create_course",
        title: `Forge mais 1 curso nesta janela ${seed}`,
      },
      {
        rewardKind: "xp",
        rewardValue: 40,
        targetValue: 1,
        taskType: "enroll_course",
        title: "Entre em 1 curso para iniciar a jornada",
      },
      {
        rewardKind: "coins",
        rewardValue: 25,
        targetValue: Math.max(context.enrollments.length, 1),
        taskType: "enroll_course",
        title: "Escolha um curso para preencher a Active Quest",
      },
    ];
  }

  return [
    {
      rewardKind: "coins",
      rewardValue: 50,
      targetValue: 1,
      taskType: "create_course",
      title: "Forge sua primeira trilha de aprendizado",
    },
    {
      rewardKind: "xp",
      rewardValue: 30,
      targetValue: 1,
      taskType: "enroll_course",
      title: "Explore os Reinos e entre em 1 curso",
    },
    {
      rewardKind: "coins",
      rewardValue: 20,
      targetValue: 2,
      taskType: "create_course",
      title: "Planeje sua segunda campanha na Forja",
    },
  ];
}

function buildPrompt(context: UserCourseContext, previousTitles: string[], window: WindowInfo) {
  const activeEnrollmentSummary = context.activeEnrollment
    ? {
        courseTitle: context.activeEnrollment.course.title,
        currentChapter: context.activeEnrollment.enrollment.currentChapter,
        completedLessons: context.activeEnrollment.enrollment.completedLessons,
        progressPercent: context.activeEnrollment.enrollment.progressPercent,
        xpEarned: context.activeEnrollment.enrollment.xpEarned,
      }
    : null;

  return {
    activeEnrollment: activeEnrollmentSummary,
    createdCourses: context.createdCourses.map((course) => course.title),
    enrollmentCount: context.enrollments.length,
    previousTitles,
    refreshWindow: {
      expiresAt: window.expiresAt.toISOString(),
      key: window.key,
      startsAt: window.startsAt.toISOString(),
    },
  };
}

async function generateWithOpenAI(
  context: UserCourseContext,
  previousTitles: string[],
  window: WindowInfo,
): Promise<BountyDraft[] | null> {
  const apiKey = getOpenAIApiKey();

  if (!apiKey) {
    return null;
  }

  const promptContext = buildPrompt(context, previousTitles, window);
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: getOpenAIModel(),
      messages: [
        {
          role: "system",
          content:
            "You generate exactly 3 measurable daily bounties for a gamified learning app. Keep titles short, varied, and actionable. Only use task types that can be measured from the provided context. Never repeat previous titles. Return JSON only.",
        },
        {
          role: "user",
          content: JSON.stringify(promptContext),
        },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "daily_bounties",
          strict: true,
          schema: {
            type: "object",
            additionalProperties: false,
            required: ["items"],
            properties: {
              items: {
                type: "array",
                minItems: 3,
                maxItems: 3,
                items: {
                  type: "object",
                  additionalProperties: false,
                  required: ["title", "taskType", "targetValue", "rewardKind", "rewardValue"],
                  properties: {
                    title: { type: "string" },
                    taskType: {
                      type: "string",
                      enum: [
                        "advance_chapter",
                        "complete_lessons",
                        "create_course",
                        "earn_course_xp",
                        "enroll_course",
                        "reach_progress",
                      ],
                    },
                    targetValue: { type: "integer", minimum: 1, maximum: 100 },
                    rewardKind: {
                      type: "string",
                      enum: ["coins", "xp"],
                    },
                    rewardValue: { type: "integer", minimum: 10, maximum: 300 },
                  },
                },
              },
            },
          },
        },
      },
      temperature: 0.9,
    }),
  });

  if (!response.ok) {
    const responseText = await response.text();
    console.error("[daily-bounties] OpenAI request failed.", response.status, responseText);
    return null;
  }

  const payload = (await response.json()) as {
    choices?: Array<{
      message?: {
        content?: string | null;
      };
    }>;
  };

  const content = payload.choices?.[0]?.message?.content;

  if (!content) {
    return null;
  }

  try {
    const parsed = JSON.parse(content) as { items?: BountyDraft[] };
    return Array.isArray(parsed.items) ? parsed.items.slice(0, 3) : null;
  } catch (error) {
    console.error("[daily-bounties] Failed to parse OpenAI JSON.", error);
    return null;
  }
}

export function evaluateDailyBountyCompletion(
  item: CampDailyBounty,
  context: UserCourseContext,
): boolean {
  switch (item.taskType) {
    case "create_course":
      return context.createdCourses.length >= item.targetValue;
    case "enroll_course":
      return context.enrollments.length >= item.targetValue;
    case "complete_lessons":
      return (context.activeEnrollment?.enrollment.completedLessons ?? 0) >= item.targetValue;
    case "reach_progress":
      return (context.activeEnrollment?.enrollment.progressPercent ?? 0) >= item.targetValue;
    case "advance_chapter":
      return (context.activeEnrollment?.enrollment.currentChapter ?? 0) >= item.targetValue;
    case "earn_course_xp":
      return (context.activeEnrollment?.enrollment.xpEarned ?? 0) >= item.targetValue;
    default:
      return false;
  }
}

function normalizeExistingBounty(item: CampDailyBounty | Record<string, unknown>, index: number) {
  const legacy = item as Record<string, unknown>;
  const title = typeof legacy.title === "string" ? legacy.title : `Bounty ${index + 1}`;
  const taskType =
    typeof legacy.taskType === "string" ? (legacy.taskType as CampDailyBounty["taskType"]) : "create_course";
  const targetValue =
    typeof legacy.targetValue === "number"
      ? legacy.targetValue
      : taskType === "create_course" || taskType === "enroll_course"
        ? 1
        : 20;

  return {
    completed: typeof legacy.completed === "boolean" ? legacy.completed : false,
    id: typeof legacy.id === "string" ? legacy.id : `${taskType}-${index}`,
    rewardText:
      typeof legacy.rewardText === "string"
        ? legacy.rewardText
        : typeof legacy.questLabel === "string"
          ? legacy.questLabel
          : "25",
    rewardVisualKey:
      typeof legacy.rewardVisualKey === "string"
        ? (legacy.rewardVisualKey as CampDailyBounty["rewardVisualKey"])
        : "coin",
    targetValue,
    taskType,
    title,
  } satisfies CampDailyBounty;
}

export async function getDailyBountiesForWindow(
  context: UserCourseContext,
  existingItems: CampDailyBounty[],
  previousTitles: string[],
) {
  const window = getWindowInfo();
  const aiDrafts = await generateWithOpenAI(context, previousTitles, window);
  const drafts = aiDrafts ?? getFallbackDrafts(context, window.key);

  const items = drafts.map((draft, index) => {
    const bounty = mapDraftToBounty(draft, index);
    return {
      ...bounty,
      completed: evaluateDailyBountyCompletion(bounty, context),
    };
  });

  return {
    expiresAt: window.expiresAt,
    generatedAt: window.startsAt,
    items,
    normalizedExistingItems: existingItems.map(normalizeExistingBounty),
  };
}

export function normalizePersistedBounties(items: CampDailyBounty[]) {
  return items.map(normalizeExistingBounty);
}
