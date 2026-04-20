import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  timestamp,
  uniqueIndex,
  varchar,
} from "drizzle-orm/pg-core";

export const usersTable = pgTable(
  "users",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    clerkId: varchar("clerk_id", { length: 255 }).notNull().unique(),
    email: varchar("email", { length: 255 }),
    username: varchar("username", { length: 255 }),
    firstName: varchar("first_name", { length: 255 }),
    lastName: varchar("last_name", { length: 255 }),
    fullName: varchar("full_name", { length: 255 }).notNull(),
    imageUrl: varchar("image_url", { length: 2048 }),
    phoneNumber: varchar("phone_number", { length: 32 }),
    emailVerified: boolean("email_verified").default(false).notNull(),
    phoneVerified: boolean("phone_verified").default(false).notNull(),
    lastSignInAt: timestamp("last_sign_in_at", { withTimezone: true }),
    role: varchar("role", { length: 64 }).default("student").notNull(),
    level: integer("level").default(1).notNull(),
    onboardingCompleted: boolean("onboarding_completed").default(false).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("users_email_unique").on(table.email),
    index("users_role_idx").on(table.role),
  ],
);

export const gameLevelsTable = pgTable(
  "game_levels",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    level: integer("level").notNull(),
    title: varchar("title", { length: 255 }).notNull(),
    xpRequired: integer("xp_required").notNull(),
    coinsRequired: integer("coins_required").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("game_levels_level_unique").on(table.level),
    index("game_levels_xp_required_idx").on(table.xpRequired),
  ],
);

export type CampAssetKey =
  | "avatar"
  | "book"
  | "chest"
  | "citadel"
  | "coin"
  | "coin-stack"
  | "crystal"
  | "fire"
  | "fortress"
  | "gem"
  | "lightning"
  | "map"
  | "medal"
  | "open-book"
  | "outpost"
  | "rocket"
  | "scroll"
  | "star"
  | "trophy";

export const coursesTable = pgTable(
  "courses",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    creatorUserId: integer("creator_user_id").references(() => usersTable.id, {
      onDelete: "set null",
    }),
    slug: varchar("slug", { length: 255 }).notNull(),
    title: varchar("title", { length: 255 }).notNull(),
    description: varchar("description", { length: 1024 }).notNull(),
    coverAssetKey: varchar("cover_asset_key", { length: 64 })
      .$type<CampAssetKey>()
      .default("open-book")
      .notNull(),
    totalChapters: integer("total_chapters").default(1).notNull(),
    totalLessons: integer("total_lessons").default(1).notNull(),
    estimatedXpReward: integer("estimated_xp_reward").default(100).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [uniqueIndex("courses_slug_unique").on(table.slug)],
);

export type CampDailyBounty = {
  completed: boolean;
  id: string;
  rewardText: string;
  rewardVisualKey: CampAssetKey;
  targetValue: number;
  taskType:
    | "advance_chapter"
    | "complete_lessons"
    | "create_course"
    | "earn_course_xp"
    | "enroll_course"
    | "reach_progress";
  title: string;
};

export type CampRealm = {
  id: string;
  isLocked?: boolean;
  isTrending?: boolean;
  requirement?: string;
  subtitle: string;
  title: string;
  visualKey: CampAssetKey;
};

export type CampTrophy = {
  id: string;
  subtitle: string;
  title: string;
  visualKey: CampAssetKey;
};

export const courseEnrollmentsTable = pgTable(
  "course_enrollments",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    userId: integer("user_id")
      .notNull()
      .references(() => usersTable.id, { onDelete: "cascade" }),
    courseId: integer("course_id")
      .notNull()
      .references(() => coursesTable.id, { onDelete: "cascade" }),
    status: varchar("status", { length: 64 }).default("active").notNull(),
    currentChapter: integer("current_chapter").default(1).notNull(),
    completedLessons: integer("completed_lessons").default(0).notNull(),
    progressPercent: integer("progress_percent").default(0).notNull(),
    xpEarned: integer("xp_earned").default(0).notNull(),
    coinsEarned: integer("coins_earned").default(0).notNull(),
    lastAccessedAt: timestamp("last_accessed_at", { withTimezone: true }),
    startedAt: timestamp("started_at", { withTimezone: true }).defaultNow().notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index("course_enrollments_user_status_idx").on(table.userId, table.status),
    uniqueIndex("course_enrollments_user_course_unique").on(table.userId, table.courseId),
  ],
);

export const userCampProfilesTable = pgTable(
  "user_camp_profiles",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    userId: integer("user_id")
      .notNull()
      .references(() => usersTable.id, { onDelete: "cascade" }),
    level: integer("level").default(1).notNull(),
    levelTitle: varchar("level_title", { length: 255 }).default("Mago do Codigo").notNull(),
    rankLabel: varchar("rank_label", { length: 255 }).default("Liga Neon").notNull(),
    streakDays: integer("streak_days").default(1).notNull(),
    xpCurrent: integer("xp_current").default(0).notNull(),
    xpTarget: integer("xp_target").default(1500).notNull(),
    bonusXp: integer("bonus_xp").default(120).notNull(),
    activeQuestChapter: varchar("active_quest_chapter", { length: 255 })
      .default("Capitulo 3")
      .notNull(),
    activeQuestTitle: varchar("active_quest_title", { length: 255 })
      .default("Reino React Native")
      .notNull(),
    activeQuestDescription: varchar("active_quest_description", { length: 1024 })
      .default(
        "Finalize os componentes interativos desta jornada para abrir a proxima arena e coletar experiencia extra.",
      )
      .notNull(),
    activeQuestProgress: integer("active_quest_progress").default(60).notNull(),
    activeQuestRewardLabel: varchar("active_quest_reward_label", { length: 255 })
      .default("Recompensa")
      .notNull(),
    activeQuestRewardValue: varchar("active_quest_reward_value", { length: 255 })
      .default("100 XP")
      .notNull(),
    activeQuestVisualKey: varchar("active_quest_visual_key", { length: 64 })
      .$type<CampAssetKey>()
      .default("open-book")
      .notNull(),
    activeQuestRewardVisualKey: varchar("active_quest_reward_visual_key", { length: 64 })
      .$type<CampAssetKey>()
      .default("crystal")
      .notNull(),
    dailyBounties: jsonb("daily_bounties").$type<CampDailyBounty[]>().notNull(),
    dailyBountiesGeneratedAt: timestamp("daily_bounties_generated_at", { withTimezone: true }),
    dailyBountiesExpiresAt: timestamp("daily_bounties_expires_at", { withTimezone: true }),
    realms: jsonb("realms").$type<CampRealm[]>().notNull(),
    trophies: jsonb("trophies").$type<CampTrophy[]>().notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [uniqueIndex("user_camp_profiles_user_id_unique").on(table.userId)],
);

export type InsertUser = typeof usersTable.$inferInsert;
export type SelectUser = typeof usersTable.$inferSelect;
export type InsertGameLevel = typeof gameLevelsTable.$inferInsert;
export type SelectGameLevel = typeof gameLevelsTable.$inferSelect;
export type InsertCourse = typeof coursesTable.$inferInsert;
export type SelectCourse = typeof coursesTable.$inferSelect;
export type InsertCourseEnrollment = typeof courseEnrollmentsTable.$inferInsert;
export type SelectCourseEnrollment = typeof courseEnrollmentsTable.$inferSelect;
export type InsertUserCampProfile = typeof userCampProfilesTable.$inferInsert;
export type SelectUserCampProfile = typeof userCampProfilesTable.$inferSelect;
