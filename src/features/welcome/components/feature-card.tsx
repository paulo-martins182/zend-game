import { StyleSheet, Text, View } from "react-native";
import type { LucideProps } from "lucide-react-native";
import type { ComponentType } from "react";
import { appTheme } from "@/src/theme/tokens";

type FeatureCardProps = {
  accentColor: string;
  accentTint: string;
  description: string;
  icon: ComponentType<LucideProps>;
  title: string;
};

export function FeatureCard({
  accentColor,
  accentTint,
  description,
  icon: Icon,
  title,
}: FeatureCardProps) {
  return (
    <View style={styles.card}>
      <View style={[styles.iconWrap, { backgroundColor: accentTint }]}>
        <Icon color={accentColor} size={22} strokeWidth={2.2} />
      </View>

      <View style={styles.copy}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: appTheme.spacing.md,
    backgroundColor: appTheme.colors.background.surfaceMid,
    borderRadius: appTheme.radius.lg,
    borderWidth: 1,
    borderColor: appTheme.colors.background.rim,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: appTheme.spacing.md,
  },
  copy: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: appTheme.colors.text.body,
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: appTheme.colors.text.secondary,
  },
});
