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

export type CampPlayerPayload = {
  avatarUrl: string | null;
  bonusXp: number;
  handle: string;
  level: number;
  levelTitle: string;
  playerName: string;
  rankLabel: string;
  streakDays: number;
  xpCurrent: number;
  xpTarget: number;
};

export type ActiveQuestPayload = {
  chapter: string;
  description: string;
  emptyStateLabel?: string;
  progress: number;
  questTitle: string;
  rewardLabel: string;
  rewardValue: string;
  rewardVisualKey: CampAssetKey;
  state: "empty" | "enrolled";
  visualKey: CampAssetKey;
};

export type DailyBountyPayload = {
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

export type RealmPayload = {
  id: string;
  isLocked?: boolean;
  isTrending?: boolean;
  requirement?: string;
  subtitle: string;
  title: string;
  visualKey: CampAssetKey;
};

export type TrophyPayload = {
  id: string;
  subtitle: string;
  title: string;
  visualKey: CampAssetKey;
};

export type CampHomePayload = {
  activeQuest: ActiveQuestPayload;
  dailyBounties: DailyBountyPayload[];
  dailyBountiesExpiresAt: string | null;
  isGeneratingBounties?: boolean;
  player: CampPlayerPayload;
  realms: RealmPayload[];
  trophies: TrophyPayload[];
};

export type GetCampHomePayload = {
  clerkId: string;
};

export function isGetCampHomePayload(value: unknown): value is GetCampHomePayload {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  return typeof candidate.clerkId === "string" && candidate.clerkId.length > 0;
}
