import { StyleSheet, Text, View } from "react-native";
import { appTheme } from "@/src/theme/tokens";

type MetricPillProps = {
  accentColor: string;
  label: string;
  value: string;
};

export function MetricPill({ accentColor, label, value }: MetricPillProps) {
  return (
    <View style={styles.container}>
      <Text style={[styles.value, { color: accentColor }]}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minWidth: 104,
    paddingHorizontal: appTheme.spacing.md,
    paddingVertical: appTheme.spacing.sm,
    backgroundColor: appTheme.colors.background.surfaceMid,
    borderRadius: appTheme.radius.md,
    borderWidth: 1,
    borderColor: appTheme.colors.background.rim,
    gap: 4,
  },
  value: {
    fontSize: 15,
    fontWeight: "900",
    letterSpacing: 0.3,
  },
  label: {
    fontSize: 12,
    color: appTheme.colors.text.secondary,
    fontWeight: "600",
  },
});
