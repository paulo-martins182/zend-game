import { appTheme } from "@/src/theme/tokens";
import {
  Shield,
  Wand2,
  Zap,
  type LucideProps,
} from "lucide-react-native";
import type { ComponentType } from "react";

type WelcomeIcon = ComponentType<LucideProps>;

export type WelcomeFeature = {
  accentColor: string;
  accentTint: string;
  description: string;
  icon: WelcomeIcon;
  title: string;
};

export const welcomeFeatures: WelcomeFeature[] = [
  {
    title: "Evolua Sua Base",
    description: "Suba de nível de uma Tenda Nômade até uma grande Cidadela.",
    icon: Zap,
    accentColor: appTheme.colors.accent.primary,
    accentTint: appTheme.colors.overlay.primaryTint,
  },
  {
    title: "Desbloqueie Habilidades",
    description: "Ganhe XP e libere novas capacidades poderosas.",
    icon: Shield,
    accentColor: appTheme.colors.accent.success,
    accentTint: appTheme.colors.overlay.successTint,
  },
];

export const welcomeBadge = {
  label: "IA powered",
  icon: Wand2,
  accentColor: appTheme.colors.accent.skill,
  accentTint: appTheme.colors.overlay.skillTint,
};
