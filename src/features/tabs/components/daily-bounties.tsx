import { Image } from "expo-image";
import { Check } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";
import type { DailyBounty } from "../camp-content";
import { appTheme } from "@/theme/tokens";

import Animated, { FadeIn, FadeOut } from "react-native-reanimated";

type DailyBountiesProps = {
  expiresAt?: string | null;
  isGenerating?: boolean;
  items: DailyBounty[];
};

function getRefreshLabel(expiresAt?: string | null, isGenerating?: boolean) {
  if (isGenerating) {
    return "Reforging...";
  }

  if (!expiresAt) {
    return "Refreshes in 6h";
  }

  const diffMs = new Date(expiresAt).getTime() - Date.now();

  if (diffMs <= 0) {
    return "Refreshing...";
  }

  const totalMinutes = Math.floor(diffMs / (1000 * 60));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return `Refreshes in ${hours}h ${minutes}m`;
}

export function DailyBounties({ expiresAt, isGenerating, items }: DailyBountiesProps) {
  return (
    <View style={styles.panel}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>DAILY BOUNTIES</Text>
        <Text style={styles.refreshLabel}>{getRefreshLabel(expiresAt, isGenerating)}</Text>
      </View>

      <View style={styles.list}>
        {isGenerating && (
          <Animated.View entering={FadeIn} exiting={FadeOut} style={styles.generatingOverlay}>
            <Text style={styles.generatingText}>Sincronizando novos desafios com a Forja...</Text>
          </Animated.View>
        )}

        {items.map((item) => (
          <View key={item.id} style={[styles.row, isGenerating && { opacity: 0.2 }]}>
            <View style={styles.leftCluster}>
              <View style={[styles.checkbox, item.completed && styles.checkboxCompleted]}>
                {item.completed ? (
                  <Check color={appTheme.colors.text.primary} size={14} strokeWidth={3} />
                ) : null}
              </View>

              <View style={styles.copy}>
                <Text
                  style={[
                    styles.title,
                    item.completed && styles.titleMuted,
                    item.completed && styles.titleCompleted,
                  ]}
                >
                  {item.title}
                </Text>
              </View>
            </View>

            <View style={styles.rewardPill}>
              <Image contentFit="contain" source={item.rewardVisual} style={styles.rewardIcon} />
              <Text style={styles.rewardValue}>{item.rewardText}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    gap: appTheme.spacing.md,
    padding: appTheme.spacing.lg,
    backgroundColor: "#0f1624",
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "rgba(30, 41, 59, 0.92)",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: appTheme.spacing.md,
  },
  eyebrow: {
    color: "#fbbf24",
    fontSize: 13,
    fontWeight: "900",
    letterSpacing: 2.2,
  },
  refreshLabel: {
    color: "#64748b",
    fontSize: 13,
    fontWeight: "700",
  },
  list: {
    gap: appTheme.spacing.md,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: appTheme.spacing.md,
  },
  leftCluster: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: appTheme.spacing.sm,
  },
  checkbox: {
    width: 26,
    height: 26,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 999,
    borderWidth: 2,
    borderColor: "rgba(51, 65, 85, 0.9)",
    backgroundColor: "transparent",
  },
  checkboxCompleted: {
    borderColor: "#10b981",
    backgroundColor: "rgba(16, 185, 129, 0.18)",
  },
  copy: {
    flex: 1,
    gap: 3,
  },
  title: {
    color: appTheme.colors.text.primary,
    fontSize: 16,
    fontWeight: "800",
  },
  titleMuted: {
    color: "#64748b",
  },
  titleCompleted: {
    textDecorationLine: "line-through",
  },
  rewardPill: {
    minWidth: 64,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: appTheme.radius.pill,
    backgroundColor: "rgba(251, 191, 36, 0.10)",
    borderWidth: 1,
    borderColor: "rgba(251, 191, 36, 0.18)",
  },
  rewardIcon: {
    width: 16,
    height: 16,
  },
  rewardValue: {
    color: "#fbbf24",
    fontSize: 14,
    fontWeight: "900",
  },
  generatingOverlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(15, 22, 36, 0.4)",
    borderRadius: 20,
  },
  generatingText: {
    color: "#fbbf24",
    fontSize: 13,
    fontWeight: "800",
    textAlign: "center",
    letterSpacing: 0.5,
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
});
