import { Image } from "expo-image";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import type { Trophy } from "../camp-content";
import { appTheme } from "@/theme/tokens";

type TrophyCabinetProps = {
  items: Trophy[];
};

export function TrophyCabinet({ items }: TrophyCabinetProps) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View style={styles.row}>
        {items.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.iconWrap}>
              <Image contentFit="contain" source={item.visual} style={styles.icon} />
            </View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.subtitle}>{item.subtitle}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: appTheme.spacing.md,
  },
  card: {
    width: 180,
    gap: appTheme.spacing.sm,
    padding: appTheme.spacing.lg,
    borderRadius: appTheme.radius.lg,
    backgroundColor: appTheme.colors.background.surfaceLow,
    borderWidth: 1,
    borderColor: "rgba(148, 163, 184, 0.12)",
  },
  iconWrap: {
    width: 52,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 18,
    backgroundColor: "rgba(168, 85, 247, 0.10)",
  },
  icon: {
    width: 24,
    height: 24,
  },
  title: {
    color: appTheme.colors.text.primary,
    fontSize: 16,
    fontWeight: "800",
    lineHeight: 20,
  },
  subtitle: {
    color: appTheme.colors.text.secondary,
    fontSize: 13,
    lineHeight: 20,
  },
});
