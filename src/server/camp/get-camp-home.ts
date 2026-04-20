import type { CampHomePayload } from "@/contracts/camp/home";
import type {
  CampDailyBounty,
  CampRealm,
  CampTrophy,
  SelectUser,
} from "@/server/db";
import { db, userCampProfilesTable, usersTable } from "@/server/db";
import { eq } from "drizzle-orm";
import {
  evaluateDailyBountyCompletion,
  getDailyBountiesForWindow,
  normalizePersistedBounties,
} from "./daily-bounties";
import { getUserCourseContext } from "./courses";
import { ensureGameLevelsSeeded, getGameLevel, getNextGameLevel } from "./game-levels";

function getFallbackHandle(user: SelectUser) {
  return user.email ?? user.username ?? `@${user.clerkId}`;
}

function getFallbackPlayerName(user: SelectUser) {
  return user.firstName ?? user.fullName ?? user.username ?? "Aventureiro";
}

function getDefaultDailyBounties(): CampDailyBounty[] {
  return [
    {
      completed: false,
      id: "create-course-1",
      rewardText: "50",
      rewardVisualKey: "coin",
      targetValue: 1,
      taskType: "create_course",
      title: "Forge seu primeiro curso",
    },
    {
      completed: false,
      id: "enroll-course-1",
      rewardText: "30",
      rewardVisualKey: "crystal",
      targetValue: 1,
      taskType: "enroll_course",
      title: "Entre em 1 curso da biblioteca",
    },
    {
      completed: false,
      id: "create-course-2",
      rewardText: "20",
      rewardVisualKey: "coin",
      targetValue: 2,
      taskType: "create_course",
      title: "Planeje sua proxima campanha",
    },
  ];
}

function getDefaultRealms(): CampRealm[] {
  return [
    {
      id: "react-native",
      title: "Cidadela React Native",
      subtitle: "Construa interfaces, navegacao e animacoes com fluidez.",
      isTrending: true,
      visualKey: "citadel",
    },
    {
      id: "typescript",
      title: "Fortaleza TypeScript",
      subtitle: "Desbloqueie tipagem forte, contratos e arquitetura segura.",
      requirement: "Requer Nivel 6",
      isLocked: true,
      visualKey: "fortress",
    },
    {
      id: "ai-systems",
      title: "Posto IA Aplicada",
      subtitle: "Automatize fluxos, prompts e agentes para acelerar sua forja.",
      visualKey: "outpost",
    },
  ];
}

function getDefaultTrophies(): CampTrophy[] {
  return [
    {
      id: "streak",
      title: "Sequencia de 7 dias",
      subtitle: "Voce nao quebrou o ritmo da arena nesta semana.",
      visualKey: "fire",
    },
    {
      id: "night-owl",
      title: "Coruja Noturna",
      subtitle: "Missoes concluidas depois das 22h renderam este selo.",
      visualKey: "medal",
    },
    {
      id: "perfect-score",
      title: "Pontuacao Perfeita",
      subtitle: "Primeiro quiz finalizado sem erros na campanha.",
      visualKey: "star",
    },
    {
      id: "treasure",
      title: "Cacador de Tesouros",
      subtitle: "Baus de recompensa coletados em sequencia.",
      visualKey: "trophy",
    },
  ];
}

async function ensureCampProfile(clerkId: string) {
  await ensureGameLevelsSeeded();

  const user = await db.query.usersTable.findFirst({
    where: eq(usersTable.clerkId, clerkId),
  });

  if (!user) {
    throw new Error("Usuario autenticado nao encontrado na tabela users.");
  }

  let campProfile = await db.query.userCampProfilesTable.findFirst({
    where: eq(userCampProfilesTable.userId, user.id),
  });

  if (!campProfile) {
    const currentLevel = user.level ?? 1;
    const currentGameLevel = await getGameLevel(currentLevel);
    const nextGameLevel = await getNextGameLevel(currentLevel);
    const seededXpCurrent = currentGameLevel?.xpRequired ?? 0;
    const seededXpTarget = nextGameLevel?.xpRequired ?? currentGameLevel?.xpRequired ?? 1500;

    const inserted = await db
      .insert(userCampProfilesTable)
      .values({
        userId: user.id,
        level: currentLevel,
        streakDays: 7,
        xpCurrent: seededXpCurrent,
        xpTarget: seededXpTarget,
        bonusXp: 120,
        levelTitle: currentGameLevel?.title ?? "Recruta da Forja",
        rankLabel: "Liga Neon",
        activeQuestChapter: "Capitulo 3",
        activeQuestTitle: "Reino React Native",
        activeQuestDescription:
          "Finalize os componentes interativos desta jornada para abrir a proxima arena e coletar experiencia extra.",
        activeQuestProgress: 60,
        activeQuestRewardLabel: "Recompensa",
        activeQuestRewardValue: "100 XP",
        activeQuestVisualKey: "open-book",
        activeQuestRewardVisualKey: "crystal",
        dailyBounties: getDefaultDailyBounties(),
        realms: getDefaultRealms(),
        trophies: getDefaultTrophies(),
      })
      .returning();

    campProfile = inserted[0];
  }

  const nextGameLevel = await getNextGameLevel(campProfile.level);
  const currentGameLevel = await getGameLevel(campProfile.level);
  const normalizedDailyBounties = normalizePersistedBounties(campProfile.dailyBounties);

  if (
    currentGameLevel &&
    (campProfile.levelTitle !== currentGameLevel.title ||
      campProfile.xpTarget !== (nextGameLevel?.xpRequired ?? currentGameLevel.xpRequired) ||
      JSON.stringify(normalizedDailyBounties) !== JSON.stringify(campProfile.dailyBounties))
  ) {
    const updated = await db
      .update(userCampProfilesTable)
      .set({
        dailyBounties: normalizedDailyBounties,
        levelTitle: currentGameLevel.title,
        xpTarget: nextGameLevel?.xpRequired ?? currentGameLevel.xpRequired,
        updatedAt: new Date(),
      })
      .where(eq(userCampProfilesTable.id, campProfile.id))
      .returning();

    campProfile = updated[0] ?? campProfile;
  }

  return {
    campProfile,
    user,
  };
}

export async function getCampHomeByClerkId(clerkId: string): Promise<CampHomePayload> {
  const { campProfile, user } = await ensureCampProfile(clerkId);
  const courseContext = await getUserCourseContext(user.id);
  const now = new Date();
  const previousTitles = campProfile.dailyBounties.map((item) => item.title);

  let dailyBounties = normalizePersistedBounties(campProfile.dailyBounties);
  let dailyBountiesExpiresAt = campProfile.dailyBountiesExpiresAt;

  const shouldRegenerate =
    !dailyBountiesExpiresAt || dailyBountiesExpiresAt.getTime() <= now.getTime();

  let isGeneratingBounties = false;

  if (shouldRegenerate) {
    isGeneratingBounties = true;
    // We return existing (expired) bounties as placeholders while the new ones are generated "behind the scenes"
    // by a follow-up request from the frontend.
  } else {
    const refreshedBounties = dailyBounties.map((item) => ({
      ...item,
      completed: evaluateDailyBountyCompletion(item, courseContext),
    }));

    if (JSON.stringify(refreshedBounties) !== JSON.stringify(dailyBounties)) {
      const updated = await db
        .update(userCampProfilesTable)
        .set({
          dailyBounties: refreshedBounties,
          updatedAt: new Date(),
        })
        .where(eq(userCampProfilesTable.id, campProfile.id))
        .returning();

      dailyBounties = updated[0]?.dailyBounties ?? refreshedBounties;
    } else {
      dailyBounties = refreshedBounties;
    }
  }

  const activeQuest = courseContext.activeEnrollment
    ? {
        chapter: `Capitulo ${courseContext.activeEnrollment.enrollment.currentChapter}`,
        description: courseContext.activeEnrollment.course.description,
        progress: Math.max(
          0,
          Math.min(courseContext.activeEnrollment.enrollment.progressPercent / 100, 1),
        ),
        questTitle: courseContext.activeEnrollment.course.title,
        rewardLabel: "Recompensa da trilha",
        rewardValue: `${courseContext.activeEnrollment.course.estimatedXpReward} XP`,
        rewardVisualKey: "crystal" as const,
        state: "enrolled" as const,
        visualKey: courseContext.activeEnrollment.course.coverAssetKey,
      }
    : {
        chapter: "Sem curso ativo",
        description:
          "Voce ainda nao iniciou uma jornada. Explore os cursos disponiveis ou crie uma nova campanha para comecar sua progressao.",
        emptyStateLabel: "Escolha sua proxima jornada",
        progress: 0,
        questTitle: "Nenhuma quest em andamento",
        rewardLabel: "Proximo passo",
        rewardValue: "Explorar ou criar",
        rewardVisualKey: "map" as const,
        state: "empty" as const,
        visualKey: "scroll" as const,
      };

  return {
    activeQuest,
    dailyBounties,
    dailyBountiesExpiresAt: dailyBountiesExpiresAt ? dailyBountiesExpiresAt.toISOString() : null,
    isGeneratingBounties,
    player: {
      avatarUrl: user.imageUrl ?? null,
      bonusXp: campProfile.bonusXp,
      handle: getFallbackHandle(user),
      level: campProfile.level,
      levelTitle: campProfile.levelTitle,
      playerName: getFallbackPlayerName(user),
      rankLabel: campProfile.rankLabel,
      streakDays: campProfile.streakDays,
      xpCurrent: campProfile.xpCurrent,
      xpTarget: campProfile.xpTarget,
    },
    realms: campProfile.realms,
    trophies: campProfile.trophies,
  };
}

export async function generateDailyBountiesByClerkId(clerkId: string): Promise<CampHomePayload> {
  const { campProfile, user } = await ensureCampProfile(clerkId);
  const courseContext = await getUserCourseContext(user.id);
  const previousTitles = campProfile.dailyBounties.map((item) => item.title);

  const dailyBounties = normalizePersistedBounties(campProfile.dailyBounties);
  const generated = await getDailyBountiesForWindow(courseContext, dailyBounties, previousTitles);

  await db
    .update(userCampProfilesTable)
    .set({
      dailyBounties: generated.items,
      dailyBountiesExpiresAt: generated.expiresAt,
      dailyBountiesGeneratedAt: generated.generatedAt,
      updatedAt: new Date(),
    })
    .where(eq(userCampProfilesTable.id, campProfile.id));

  return getCampHomeByClerkId(clerkId);
}
