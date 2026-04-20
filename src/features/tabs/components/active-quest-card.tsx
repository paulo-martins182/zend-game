import { Image } from "expo-image";
import { useEffect, useRef } from "react";
import { Animated, Pressable, StyleSheet, Text, View } from "react-native";
import { ProgressRing } from "./progress-ring";
import { appTheme } from "@/theme/tokens";

const playIcon = require("../../../../assets/images/rocket.png");

type ActiveQuestCardProps = {
  chapter: string;
  description: string;
  onPress: () => void;
  progress: number;
  questTitle: string;
  rewardLabel: string;
  rewardValue: string;
  rewardVisual: number;
  visual: number;
};

export function ActiveQuestCard({
  chapter,
  description,
  onPress,
  progress,
  questTitle,
  rewardLabel,
  rewardValue,
  rewardVisual,
  visual,
}: ActiveQuestCardProps) {
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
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
  }, [pulse]);

  return (
    <View style={styles.card}>
      <View pointerEvents="none" style={styles.artworkWrap}>
        <Image contentFit="contain" source={visual} style={styles.artwork} />
      </View>

      <View style={styles.topRow}>
        <View style={styles.copy}>
          <Text style={styles.eyebrow}>{chapter}</Text>
          <Text style={styles.title}>{questTitle}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>

        <ProgressRing progress={progress} />
      </View>

      <View style={styles.footer}>
        <View style={styles.rewardChip}>
          <Image contentFit="contain" source={rewardVisual} style={styles.rewardIcon} />
          <View>
            <Text style={styles.rewardLabel}>{rewardLabel}</Text>
            <Text style={styles.rewardValue}>{rewardValue}</Text>
          </View>
        </View>

        <Animated.View style={{ transform: [{ scale: pulse }] }}>
          <Pressable onPress={onPress} style={({ pressed }) => [styles.playButton, pressed && styles.playButtonPressed]}>
            <Image contentFit="contain" source={playIcon} style={styles.playIcon} />
            <Text style={styles.playText}>Continuar</Text>
          </Pressable>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    overflow: "hidden",
    gap: appTheme.spacing.lg,
    padding: appTheme.spacing.lg,
    backgroundColor: "rgba(15, 23, 42, 0.82)",
    borderRadius: appTheme.radius.xl,
    borderWidth: 1,
    borderColor: "rgba(56, 189, 248, 0.28)",
    shadowColor: appTheme.colors.accent.skill,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 12,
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
    alignItems: "center",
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
  title: {
    color: appTheme.colors.text.primary,
    fontSize: 24,
    fontWeight: "900",
    lineHeight: 28,
  },
  description: {
    color: appTheme.colors.text.secondary,
    fontSize: 14,
    lineHeight: 22,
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
