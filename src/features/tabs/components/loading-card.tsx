import { StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { appTheme } from "@/theme/tokens";
import { useEffect } from "react";

type LoadingCardProps = {
  height?: number;
};

export function LoadingCard({ height = 140 }: LoadingCardProps) {
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    opacity.value = withRepeat(withTiming(0.6, { duration: 1000 }), -1, true);
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <View style={[styles.card, { height }]}>
      <Animated.View style={[styles.shimmer, animatedStyle]} />
      <View style={styles.content}>
        <View style={styles.lineLong} />
        <View style={styles.lineShort} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: appTheme.colors.background.surfaceLow,
    borderRadius: appTheme.radius.xl,
    borderWidth: 1,
    borderColor: appTheme.colors.background.rim,
    overflow: "hidden",
    justifyContent: "flex-end",
    padding: appTheme.spacing.lg,
  },
  shimmer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
  },
  content: {
    gap: appTheme.spacing.sm,
  },
  lineLong: {
    height: 12,
    width: "70%",
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderRadius: 6,
  },
  lineShort: {
    height: 12,
    width: "40%",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 6,
  },
});
