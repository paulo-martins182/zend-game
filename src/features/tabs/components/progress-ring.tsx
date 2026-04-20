import Svg, { Circle } from "react-native-svg";
import { StyleSheet, Text, View } from "react-native";
import { appTheme } from "@/theme/tokens";

type ProgressRingProps = {
  progress: number;
  size?: number;
  strokeWidth?: number;
  sublabel?: string;
};

export function ProgressRing({
  progress,
  size = 102,
  strokeWidth = 10,
  sublabel = "concluido",
}: ProgressRingProps) {
  const clampedProgress = Math.max(0, Math.min(progress, 1));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - clampedProgress);

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg height={size} width={size}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          fill="none"
          r={radius}
          stroke="rgba(148, 163, 184, 0.14)"
          strokeWidth={strokeWidth}
        />
        <Circle
          cx={size / 2}
          cy={size / 2}
          fill="none"
          r={radius}
          stroke={appTheme.colors.accent.skill}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          strokeWidth={strokeWidth}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>

      <View style={styles.content}>
        <Text style={styles.value}>{Math.round(clampedProgress * 100)}%</Text>
        <Text style={styles.sublabel}>{sublabel}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
  },
  value: {
    color: appTheme.colors.text.primary,
    fontSize: 20,
    fontWeight: "900",
  },
  sublabel: {
    color: appTheme.colors.text.secondary,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
});
