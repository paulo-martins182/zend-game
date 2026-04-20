export type CampPlayer = {
  avatar: number;
  level: number;
  levelTitle: string;
  rankLabel: string;
  streakDays: number;
  xpCurrent: number;
  xpTarget: number;
};

export type ActiveQuest = {
  chapter: string;
  description: string;
  progress: number;
  questTitle: string;
  rewardLabel: string;
  rewardValue: string;
  rewardVisual: number;
  visual: number;
};

export type DailyBounty = {
  id: string;
  questLabel: string;
  rewardLabel: string;
  rewardVisual: number;
  subtitle: string;
  title: string;
  visual: number;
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

export const campPlayer: CampPlayer = {
  avatar: require("../../../assets/images/avatar.png"),
  level: 5,
  levelTitle: "Mago do Codigo",
  rankLabel: "Liga Neon",
  streakDays: 7,
  xpCurrent: 1240,
  xpTarget: 1500,
};

export const activeQuest: ActiveQuest = {
  chapter: "Capitulo 3",
  description:
    "Finalize os componentes interativos desta jornada para abrir a proxima arena e coletar experiencia extra.",
  progress: 0.6,
  questTitle: "Reino React Native",
  rewardLabel: "Recompensa",
  rewardValue: "100 XP",
  rewardVisual: require("../../../assets/images/crystal.png"),
  visual: require("../../../assets/images/open-book.png"),
};

export const dailyBounties: DailyBounty[] = [
  {
    id: "study-15",
    title: "Estude por 15 minutos",
    subtitle: "Mantenha a chama ativa com uma sessao curta de foco.",
    questLabel: "30 moedas",
    rewardLabel: "Loot rapido",
    rewardVisual: require("../../../assets/images/coin.png"),
    visual: require("../../../assets/images/lightning.png"),
  },
  {
    id: "ace-quiz",
    title: "Acerte 1 quiz",
    subtitle: "Teste sua precisao e aumente a barra de dominio da trilha atual.",
    questLabel: "80 XP",
    rewardLabel: "Bonus de precisao",
    rewardVisual: require("../../../assets/images/gem.png"),
    visual: require("../../../assets/images/book.png"),
  },
  {
    id: "start-topic",
    title: "Comece um novo topico",
    subtitle: "Abra uma nova frente e avance para a proxima habilidade desbloqueavel.",
    questLabel: "1 bau",
    rewardLabel: "Item raro",
    rewardVisual: require("../../../assets/images/chest.png"),
    visual: require("../../../assets/images/rocket.png"),
  },
];

export const realms: Realm[] = [
  {
    id: "react-native",
    title: "Cidadela React Native",
    subtitle: "Construa interfaces, navegacao e animacoes com fluidez.",
    isTrending: true,
    visual: require("../../../assets/images/citadel.png"),
  },
  {
    id: "typescript",
    title: "Fortaleza TypeScript",
    subtitle: "Desbloqueie tipagem forte, contratos e arquitetura segura.",
    requirement: "Requer Nivel 6",
    isLocked: true,
    visual: require("../../../assets/images/fortress.png"),
  },
  {
    id: "ai-systems",
    title: "Posto IA Aplicada",
    subtitle: "Automatize fluxos, prompts e agentes para acelerar sua forja.",
    visual: require("../../../assets/images/outpost.png"),
  },
];

export const trophies: Trophy[] = [
  {
    id: "streak",
    title: "Sequencia de 7 dias",
    subtitle: "Voce nao quebrou o ritmo da arena nesta semana.",
    visual: require("../../../assets/images/fire.png"),
  },
  {
    id: "night-owl",
    title: "Coruja Noturna",
    subtitle: "Missoes concluidas depois das 22h renderam este selo.",
    visual: require("../../../assets/images/medal.png"),
  },
  {
    id: "perfect-score",
    title: "Pontuacao Perfeita",
    subtitle: "Primeiro quiz finalizado sem erros na campanha.",
    visual: require("../../../assets/images/star.png"),
  },
  {
    id: "treasure",
    title: "Cacador de Tesouros",
    subtitle: "Baus de recompensa coletados em sequencia.",
    visual: require("../../../assets/images/trophy.png"),
  },
];
