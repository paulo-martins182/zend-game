import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";
import { appTheme } from "@/theme/tokens";

type SectionHeaderProps = {
  icon: number;
  subtitle: string;
  title: string;
};

export function SectionHeader({ icon, subtitle, title }: SectionHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.iconBadge}>
        <Image contentFit="contain" source={icon} style={styles.icon} />
      </View>

      <View style={styles.copy}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: appTheme.spacing.md,
  },
  iconBadge: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: "rgba(17, 24, 39, 0.9)",
    borderWidth: 1,
    borderColor: "rgba(148, 163, 184, 0.18)",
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
    fontSize: 21,
    fontWeight: "900",
  },
  subtitle: {
    color: appTheme.colors.text.secondary,
    fontSize: 13,
    lineHeight: 20,
  },
});
