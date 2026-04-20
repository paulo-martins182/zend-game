import type {
  CampAssetKey,
  DailyBountyPayload,
  RealmPayload,
  TrophyPayload,
} from "@/contracts/camp/home";

export type CampPlayer = {
  avatar: number;
  avatarUrl?: string | null;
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

export type ActiveQuest = {
  chapter: string;
  description: string;
  emptyStateLabel?: string;
  progress: number;
  questTitle: string;
  rewardLabel: string;
  rewardValue: string;
  rewardVisual: number;
  state: "empty" | "enrolled";
  visual: number;
};

export type DailyBounty = {
  completed: boolean;
  id: string;
  rewardText: string;
  rewardVisual: number;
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

export type Realm = {
  id: string;
  isLocked?: boolean;
  isTrending?: boolean;
  requirement?: string;
  subtitle: string;
  title: string;
  visual: number;
};

export type Trophy = {
  id: string;
  subtitle: string;
  title: string;
  visual: number;
};

export const campSectionIcons = {
  quest: require("../../../assets/images/scroll.png"),
  bounties: require("../../../assets/images/coin-stack.png"),
  realms: require("../../../assets/images/map.png"),
  trophies: require("../../../assets/images/trophy.png"),
} as const;

export const campAssetMap: Record<CampAssetKey, number> = {
  avatar: require("../../../assets/images/avatar.png"),
  book: require("../../../assets/images/book.png"),
  chest: require("../../../assets/images/chest.png"),
  citadel: require("../../../assets/images/citadel.png"),
  coin: require("../../../assets/images/coin.png"),
  "coin-stack": require("../../../assets/images/coin-stack.png"),
  crystal: require("../../../assets/images/crystal.png"),
  fire: require("../../../assets/images/fire.png"),
  fortress: require("../../../assets/images/fortress.png"),
  gem: require("../../../assets/images/gem.png"),
  lightning: require("../../../assets/images/lightning.png"),
  map: require("../../../assets/images/map.png"),
  medal: require("../../../assets/images/medal.png"),
  "open-book": require("../../../assets/images/open-book.png"),
  outpost: require("../../../assets/images/outpost.png"),
  rocket: require("../../../assets/images/rocket.png"),
  scroll: require("../../../assets/images/scroll.png"),
  star: require("../../../assets/images/star.png"),
  trophy: require("../../../assets/images/trophy.png"),
};

export const campHomeFallback = {
  player: {
    avatar: campAssetMap.avatar,
    avatarUrl: null,
    bonusXp: 120,
    handle: "@dsforge.ai",
    level: 5,
    levelTitle: "Mago do Codigo",
    playerName: "Aventureiro",
    rankLabel: "Liga Neon",
    streakDays: 7,
    xpCurrent: 1240,
    xpTarget: 1500,
  } satisfies CampPlayer,
  activeQuest: {
    chapter: "Capitulo 3",
    description:
      "Finalize os componentes interativos desta jornada para abrir a proxima arena e coletar experiencia extra.",
    progress: 0.6,
    questTitle: "Reino React Native",
    rewardLabel: "Recompensa",
    rewardValue: "100 XP",
    rewardVisual: campAssetMap.crystal,
    state: "enrolled",
    visual: campAssetMap["open-book"],
  } satisfies ActiveQuest,
  dailyBounties: [
    {
      completed: true,
      id: "study-15",
      rewardText: "30",
      targetValue: 1,
      taskType: "create_course",
      title: "Estude por 15 minutos",
      rewardVisual: campAssetMap.coin,
    },
    {
      completed: false,
      id: "ace-quiz",
      rewardText: "80",
      targetValue: 1,
      taskType: "enroll_course",
      title: "Acerte 1 quiz",
      rewardVisual: campAssetMap.gem,
    },
    {
      completed: false,
      id: "start-topic",
      rewardText: "1",
      targetValue: 1,
      taskType: "create_course",
      title: "Comece um novo topico",
      rewardVisual: campAssetMap.chest,
    },
  ] satisfies DailyBounty[],
  realms: [
    {
      id: "react-native",
      title: "Cidadela React Native",
      subtitle: "Construa interfaces, navegacao e animacoes com fluidez.",
      isTrending: true,
      visual: campAssetMap.citadel,
    },
    {
      id: "typescript",
      title: "Fortaleza TypeScript",
      subtitle: "Desbloqueie tipagem forte, contratos e arquitetura segura.",
      requirement: "Requer Nivel 6",
      isLocked: true,
      visual: campAssetMap.fortress,
    },
    {
      id: "ai-systems",
      title: "Posto IA Aplicada",
      subtitle: "Automatize fluxos, prompts e agentes para acelerar sua forja.",
      visual: campAssetMap.outpost,
    },
  ] satisfies Realm[],
  trophies: [
    {
      id: "streak",
      title: "Sequencia de 7 dias",
      subtitle: "Voce nao quebrou o ritmo da arena nesta semana.",
      visual: campAssetMap.fire,
    },
    {
      id: "night-owl",
      title: "Coruja Noturna",
      subtitle: "Missoes concluidas depois das 22h renderam este selo.",
      visual: campAssetMap.medal,
    },
    {
      id: "perfect-score",
      title: "Pontuacao Perfeita",
      subtitle: "Primeiro quiz finalizado sem erros na campanha.",
      visual: campAssetMap.star,
    },
    {
      id: "treasure",
      title: "Cacador de Tesouros",
      subtitle: "Baus de recompensa coletados em sequencia.",
      visual: campAssetMap.trophy,
    },
  ] satisfies Trophy[],
};

export function mapDailyBounties(items: DailyBountyPayload[]): DailyBounty[] {
  return items.map((item) => ({
    ...item,
    rewardVisual: campAssetMap[item.rewardVisualKey],
  }));
}

export function mapRealms(items: RealmPayload[]): Realm[] {
  return items.map((item) => ({
    ...item,
    visual: campAssetMap[item.visualKey],
  }));
}

export function mapTrophies(items: TrophyPayload[]): Trophy[] {
  return items.map((item) => ({
    ...item,
    visual: campAssetMap[item.visualKey],
  }));
}
