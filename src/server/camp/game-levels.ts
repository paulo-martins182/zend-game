import { asc, eq, gte } from "drizzle-orm";
import { db, gameLevelsTable } from "@/server/db";

const defaultGameLevels = [
  { level: 1, title: "Recruta da Forja", xpRequired: 0, coinsRequired: 0 },
  { level: 2, title: "Aprendiz Arcano", xpRequired: 300, coinsRequired: 120 },
  { level: 3, title: "Explorador de Codigo", xpRequired: 700, coinsRequired: 280 },
  { level: 4, title: "Ferreiro de Builds", xpRequired: 1150, coinsRequired: 460 },
  { level: 5, title: "Mago do Codigo", xpRequired: 1500, coinsRequired: 650 },
  { level: 6, title: "Guardiao das Quests", xpRequired: 1950, coinsRequired: 860 },
  { level: 7, title: "Estrategista Neon", xpRequired: 2450, coinsRequired: 1100 },
  { level: 8, title: "Mestre da Arena", xpRequired: 3000, coinsRequired: 1380 },
  { level: 9, title: "Arquiteto da Forja", xpRequired: 3650, coinsRequired: 1700 },
  { level: 10, title: "Lenda DS Forge", xpRequired: 4400, coinsRequired: 2050 },
] as const;

let seedPromise: Promise<void> | null = null;

export async function ensureGameLevelsSeeded() {
  if (!seedPromise) {
    seedPromise = db
      .insert(gameLevelsTable)
      .values(defaultGameLevels.map((level) => ({ ...level })))
      .onConflictDoNothing({
        target: gameLevelsTable.level,
      })
      .then(() => undefined)
      .finally(() => {
        seedPromise = null;
      });
  }

  await seedPromise;
}

export async function getGameLevel(level: number) {
  await ensureGameLevelsSeeded();

  return db.query.gameLevelsTable.findFirst({
    where: eq(gameLevelsTable.level, level),
  });
}

export async function getNextGameLevel(level: number) {
  await ensureGameLevelsSeeded();

  return db.query.gameLevelsTable.findFirst({
    where: gte(gameLevelsTable.level, level + 1),
    orderBy: asc(gameLevelsTable.level),
  });
}
