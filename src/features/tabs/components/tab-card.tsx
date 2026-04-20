import { StyleSheet, Text, View } from "react-native";
import { appTheme } from "@/theme/tokens";

type TabCardProps = {
  description: string;
  eyebrow?: string;
  title: string;
  value?: string;
};

export function TabCard({ description, eyebrow, title, value }: TabCardProps) {
  return (
    <View style={styles.card}>
      {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {value ? <Text style={styles.value}>{value}</Text> : null}
      </View>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: appTheme.spacing.sm,
    padding: appTheme.spacing.lg,
    backgroundColor: appTheme.colors.background.surfaceLow,
    borderRadius: appTheme.radius.lg,
    borderWidth: 1,
    borderColor: appTheme.colors.background.rim,
  },
  eyebrow: {
    ...appTheme.typography.eyebrow,
    color: appTheme.colors.accent.skill,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: appTheme.spacing.md,
  },
  title: {
    flex: 1,
    color: appTheme.colors.text.primary,
    fontSize: 18,
    fontWeight: "800",
  },
  value: {
    color: appTheme.colors.accent.primary,
    fontSize: 16,
    fontWeight: "900",
  },
  description: {
    color: appTheme.colors.text.secondary,
    fontSize: 14,
    lineHeight: 22,
  },
});
