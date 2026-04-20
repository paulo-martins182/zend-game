import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";
import type { DailyBounty } from "../camp-content";
import { appTheme } from "@/theme/tokens";

type DailyBountiesProps = {
  items: DailyBounty[];
};

export function DailyBounties({ items }: DailyBountiesProps) {
  return (
    <View style={styles.list}>
      {items.map((item) => (
        <View key={item.id} style={styles.row}>
          <View style={styles.leftCluster}>
            <View style={styles.iconBadge}>
              <Image contentFit="contain" source={item.visual} style={styles.icon} />
            </View>

            <View style={styles.copy}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.subtitle}>{item.subtitle}</Text>
            </View>
          </View>

          <View style={styles.rewardWrap}>
            <Text style={styles.rewardLabel}>{item.rewardLabel}</Text>
            <View style={styles.rewardChip}>
              <Image contentFit="contain" source={item.rewardVisual} style={styles.rewardIcon} />
              <Text style={styles.rewardValue}>{item.questLabel}</Text>
            </View>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: appTheme.spacing.sm,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: appTheme.spacing.md,
    padding: appTheme.spacing.md,
    backgroundColor: "rgba(22, 20, 8, 0.92)",
    borderRadius: appTheme.radius.lg,
    borderWidth: 1,
    borderColor: "rgba(251, 191, 36, 0.18)",
  },
  leftCluster: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: appTheme.spacing.md,
  },
  iconBadge: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
    backgroundColor: "rgba(251, 191, 36, 0.12)",
  },
  icon: {
    width: 22,
    height: 22,
  },
  copy: {
    flex: 1,
    gap: 4,
  },
  title: {
    color: appTheme.colors.text.primary,
    fontSize: 16,
    fontWeight: "800",
  },
  subtitle: {
    color: appTheme.colors.text.secondary,
    fontSize: 13,
    lineHeight: 20,
  },
  rewardWrap: {
    alignItems: "flex-end",
    gap: 6,
  },
  rewardLabel: {
    color: "#fef3c7",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.3,
  },
  rewardChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: appTheme.radius.pill,
    backgroundColor: "rgba(251, 191, 36, 0.14)",
  },
  rewardIcon: {
    width: 16,
    height: 16,
  },
  rewardValue: {
    color: "#fde68a",
    fontSize: 13,
    fontWeight: "900",
  },
});
