import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";
import { appTheme } from "@/theme/tokens";

const fireIcon = require("../../../../assets/images/fire.png");
const crystalIcon = require("../../../../assets/images/crystal.png");
const shieldIcon = require("../../../../assets/images/shield.png");

type PlayerCardProps = {
  avatar: number | string;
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

export function PlayerCard({
  avatar,
  bonusXp,
  handle,
  level,
  levelTitle,
  playerName,
  rankLabel,
  streakDays,
  xpCurrent,
  xpTarget,
}: PlayerCardProps) {
  const progress = Math.min(xpCurrent / xpTarget, 1);

  return (
    <View style={styles.card}>
      <View pointerEvents="none" style={[styles.glow, styles.glowPrimary]} />
      <View pointerEvents="none" style={[styles.glow, styles.glowSkill]} />

      <View style={styles.header}>
        <View style={styles.copy}>
          <Text style={styles.levelEyebrow}>PLAYER CARD</Text>
          <Text style={styles.playerName}>{playerName}</Text>
          <Text style={styles.levelTitle}>
            Nivel {level} {levelTitle}
          </Text>
          <Text style={styles.handle}>{handle}</Text>
        </View>

        <View style={styles.avatarFrame}>
          <Image contentFit="cover" source={avatar} style={styles.avatar} />
        </View>
      </View>

      <View style={styles.progressBlock}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressLabel}>XP ate o proximo nivel</Text>
          <Text style={styles.progressValue}>
            {xpCurrent}/{xpTarget}
          </Text>
        </View>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
        </View>
      </View>

      <View style={styles.statsRow}>
        <PlayerStatChip icon={fireIcon} label="Sequencia" value={`${streakDays} dias`} />
        <PlayerStatChip icon={crystalIcon} label="XP bonus" value={`+${bonusXp}`} />
        <PlayerStatChip icon={shieldIcon} label="Classe" value={rankLabel} />
      </View>
    </View>
  );
}

type PlayerStatChipProps = {
  icon: number;
  label: string;
  value: string;
};

function PlayerStatChip({ icon, label, value }: PlayerStatChipProps) {
  return (
    <View style={styles.statChip}>
      <Image contentFit="contain" source={icon} style={styles.statIcon} />
      <View style={styles.statCopy}>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: "hidden",
    gap: appTheme.spacing.lg,
    padding: appTheme.spacing.lg,
    backgroundColor: "#131b31",
    borderRadius: appTheme.radius.xl,
    borderWidth: 1,
    borderColor: "rgba(148, 163, 184, 0.18)",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.26,
    shadowRadius: 22,
    elevation: 14,
  },
  glow: {
    position: "absolute",
    borderRadius: appTheme.radius.pill,
  },
  glowPrimary: {
    top: -70,
    right: -40,
    width: 210,
    height: 210,
    backgroundColor: "rgba(168, 85, 247, 0.30)",
  },
  glowSkill: {
    bottom: -90,
    left: -20,
    width: 180,
    height: 180,
    backgroundColor: "rgba(56, 189, 248, 0.24)",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: appTheme.spacing.md,
  },
  copy: {
    flex: 1,
    gap: 6,
  },
  levelEyebrow: {
    ...appTheme.typography.eyebrow,
    color: "#d8b4fe",
  },
  playerName: {
    color: appTheme.colors.text.primary,
    fontSize: 30,
    fontWeight: "900",
    lineHeight: 34,
  },
  levelTitle: {
    color: "#dbeafe",
    fontSize: 16,
    fontWeight: "800",
  },
  handle: {
    color: appTheme.colors.text.secondary,
    fontSize: 13,
  },
  avatarFrame: {
    width: 86,
    height: 86,
    padding: 4,
    borderRadius: 28,
    backgroundColor: "rgba(255, 255, 255, 0.14)",
  },
  avatar: {
    width: "100%",
    height: "100%",
    borderRadius: 24,
  },
  progressBlock: {
    gap: appTheme.spacing.sm,
  },
  progressHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: appTheme.spacing.md,
  },
  progressLabel: {
    flex: 1,
    color: appTheme.colors.text.body,
    fontSize: 14,
    fontWeight: "700",
  },
  progressValue: {
    color: appTheme.colors.text.primary,
    fontSize: 14,
    fontWeight: "900",
  },
  progressTrack: {
    height: 12,
    overflow: "hidden",
    borderRadius: appTheme.radius.pill,
    backgroundColor: "rgba(255, 255, 255, 0.14)",
  },
  progressFill: {
    height: "100%",
    borderRadius: appTheme.radius.pill,
    backgroundColor: appTheme.colors.accent.skill,
  },
  statsRow: {
    flexDirection: "row",
    gap: appTheme.spacing.sm,
  },
  statChip: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: appTheme.spacing.sm,
    borderRadius: appTheme.radius.md,
    backgroundColor: "rgba(9, 14, 28, 0.42)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
  },
  statIcon: {
    width: 18,
    height: 18,
  },
  statCopy: {
    flex: 1,
  },
  statValue: {
    color: appTheme.colors.text.primary,
    fontSize: 13,
    fontWeight: "900",
  },
  statLabel: {
    color: appTheme.colors.text.secondary,
    fontSize: 11,
    fontWeight: "700",
  },
});
