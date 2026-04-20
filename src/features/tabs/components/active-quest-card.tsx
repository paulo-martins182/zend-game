import { Image } from "expo-image";
import { Compass, Sparkles } from "lucide-react-native";
import { useEffect, useRef } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";
import { ProgressRing } from "./progress-ring";
import { appTheme } from "@/theme/tokens";

const playIcon = require("../../../../assets/images/rocket.png");

type ActiveQuestCardProps = {
  chapter: string;
  description: string;
  emptyStateLabel?: string;
  onCreateCourse?: () => void;
  onExploreCourses?: () => void;
  onPress: () => void;
  progress: number;
  questTitle: string;
  rewardLabel: string;
  rewardValue: string;
  rewardVisual: number;
  state: "empty" | "enrolled";
  visual: number;
};

export function ActiveQuestCard({
  chapter,
  description,
  emptyStateLabel,
  onCreateCourse,
  onExploreCourses,
  onPress,
  progress,
  questTitle,
  rewardLabel,
  rewardValue,
  rewardVisual,
  state,
  visual,
}: ActiveQuestCardProps) {
  const pulse = useRef(new Animated.Value(1)).current;
  const isEmpty = state === "empty";

  useEffect(() => {
    if (isEmpty) {
      return;
    }

    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.04,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [isEmpty, pulse]);

  return (
    <View style={[styles.card, isEmpty && styles.emptyCard]}>
      {isEmpty ? (
        <>
          <View pointerEvents="none" style={[styles.glow, styles.glowPrimary]} />
          <View pointerEvents="none" style={[styles.glow, styles.glowSkill]} />
        </>
      ) : (
        <View pointerEvents="none" style={styles.artworkWrap}>
          <Image contentFit="contain" source={visual} style={styles.artwork} />
        </View>
      )}

      <View style={styles.topRow}>
        <View style={styles.copy}>
          <Text style={[styles.eyebrow, isEmpty && styles.emptyEyebrow]}>
            {isEmpty ? "NO ACTIVE QUEST" : chapter}
          </Text>
          <Text style={styles.title}>{questTitle}</Text>
          <Text style={styles.description}>{description}</Text>
          {isEmpty && emptyStateLabel ? (
            <Text style={styles.emptyHelper}>{emptyStateLabel}</Text>
          ) : null}
        </View>

        {!isEmpty ? <ProgressRing progress={progress} /> : null}
      </View>

      {!isEmpty ? (
        <View style={styles.footer}>
          <View style={styles.rewardChip}>
            <Image contentFit="contain" source={rewardVisual} style={styles.rewardIcon} />
            <View>
              <Text style={styles.rewardLabel}>{rewardLabel}</Text>
              <Text style={styles.rewardValue}>{rewardValue}</Text>
            </View>
          </View>

          <Animated.View style={{ transform: [{ scale: pulse }] }}>
            <Pressable
              onPress={onPress}
              style={({ pressed }) => [styles.playButton, pressed && styles.playButtonPressed]}
            >
              <Image contentFit="contain" source={playIcon} style={styles.playIcon} />
              <Text style={styles.playText}>Continuar</Text>
            </Pressable>
          </Animated.View>
        </View>
      ) : (
        <View style={styles.actionRow}>
          <Pressable
            onPress={onExploreCourses}
            style={({ pressed }) => [styles.secondaryButton, pressed && styles.playButtonPressed]}
          >
            <Compass color="#f8fafc" size={18} strokeWidth={2.4} />
            <Text style={styles.secondaryButtonText}>EXPLORE</Text>
          </Pressable>

          <Pressable
            onPress={onCreateCourse}
            style={({ pressed }) => [styles.primaryButton, pressed && styles.playButtonPressed]}
          >
            <Sparkles color={appTheme.colors.text.primary} size={18} strokeWidth={2.4} />
            <Text style={styles.primaryButtonText}>FORGE NEW</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: "hidden",
    gap: appTheme.spacing.lg,
    padding: appTheme.spacing.lg,
    backgroundColor: "rgba(15, 23, 42, 0.82)",
    borderRadius: 30,
    borderWidth: 1,
    borderColor: "rgba(56, 189, 248, 0.28)",
    shadowColor: appTheme.colors.accent.skill,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 12,
  },
  emptyCard: {
    backgroundColor: "#101420",
    borderColor: "rgba(91, 92, 246, 0.28)",
    shadowColor: "#5b5cf6",
  },
  glow: {
    position: "absolute",
    borderRadius: appTheme.radius.pill,
  },
  glowPrimary: {
    right: -70,
    top: -120,
    width: 260,
    height: 260,
    backgroundColor: "rgba(91, 92, 246, 0.08)",
  },
  glowSkill: {
    left: 60,
    bottom: -130,
    width: 220,
    height: 220,
    backgroundColor: "rgba(14, 165, 233, 0.10)",
  },
  artworkWrap: {
    position: "absolute",
    top: -18,
    right: -12,
    opacity: 0.14,
  },
  artwork: {
    width: 132,
    height: 132,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: appTheme.spacing.lg,
  },
  copy: {
    flex: 1,
    gap: 8,
  },
  eyebrow: {
    ...appTheme.typography.eyebrow,
    color: "#7dd3fc",
  },
  emptyEyebrow: {
    color: "#a855f7",
  },
  title: {
    color: appTheme.colors.text.primary,
    fontSize: 22,
    fontWeight: "900",
    lineHeight: 30,
  },
  description: {
    color: appTheme.colors.text.secondary,
    fontSize: 14,
    lineHeight: 24,
  },
  emptyHelper: {
    color: "#64748b",
    fontSize: 14,
    fontWeight: "700",
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: appTheme.spacing.md,
  },
  rewardChip: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: appTheme.spacing.sm,
    borderRadius: appTheme.radius.md,
    backgroundColor: "rgba(8, 47, 73, 0.42)",
  },
  rewardIcon: {
    width: 22,
    height: 22,
  },
  rewardLabel: {
    color: appTheme.colors.text.secondary,
    fontSize: 12,
    fontWeight: "700",
  },
  rewardValue: {
    color: "#fef08a",
    fontSize: 16,
    fontWeight: "900",
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: appTheme.spacing.sm,
  },
  secondaryButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 17,
    borderRadius: 18,
    backgroundColor: "#1b2434",
    borderWidth: 1,
    borderColor: "rgba(148, 163, 184, 0.16)",
  },
  secondaryButtonText: {
    color: "#f8fafc",
    fontSize: 14,
    fontWeight: "900",
    letterSpacing: 0.6,
  },
  primaryButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: 17,
    borderRadius: 18,
    backgroundColor: "#5b5cf6",
  },
  primaryButtonText: {
    color: appTheme.colors.text.primary,
    fontSize: 14,
    fontWeight: "900",
    letterSpacing: 0.6,
  },
  playButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: appTheme.spacing.md,
    paddingVertical: 14,
    borderRadius: appTheme.radius.pill,
    backgroundColor: appTheme.colors.accent.primary,
  },
  playButtonPressed: {
    opacity: 0.92,
  },
  playIcon: {
    width: 18,
    height: 18,
  },
  playText: {
    color: appTheme.colors.text.primary,
    fontSize: 14,
    fontWeight: "900",
    letterSpacing: 0.4,
  },
});
