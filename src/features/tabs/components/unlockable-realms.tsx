import { Image } from "expo-image";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import type { Realm } from "../camp-content";
import { appTheme } from "@/theme/tokens";

const fireIcon = require("../../../../assets/images/fire.png");
const shieldIcon = require("../../../../assets/images/shield.png");
const mapIcon = require("../../../../assets/images/map.png");

type UnlockableRealmsProps = {
  items: Realm[];
};

export function UnlockableRealms({ items }: UnlockableRealmsProps) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View style={styles.row}>
        {items.map((item) => (
          <View key={item.id} style={[styles.card, item.isLocked ? styles.cardLocked : null]}>
            <Image contentFit="cover" source={item.visual} style={styles.heroImage} />
            <View style={styles.overlay} />

            <View style={styles.badges}>
              {item.isTrending ? (
                <Badge icon={fireIcon} label="Em alta" tone="hot" />
              ) : item.isLocked ? (
                <Badge icon={shieldIcon} label="Bloqueado" tone="locked" />
              ) : (
                <Badge icon={mapIcon} label="Pronto" tone="ready" />
              )}
            </View>

            <View style={styles.cardBody}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.subtitle}>{item.subtitle}</Text>
              {item.requirement ? <Text style={styles.requirement}>{item.requirement}</Text> : null}
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

type BadgeProps = {
  icon: number;
  label: string;
  tone: "hot" | "locked" | "ready";
};

function Badge({ icon, label, tone }: BadgeProps) {
  return (
    <View
      style={[
        styles.badge,
        tone === "hot" ? styles.badgeHot : null,
        tone === "locked" ? styles.badgeLocked : null,
        tone === "ready" ? styles.badgeReady : null,
      ]}
    >
      <Image contentFit="contain" source={icon} style={styles.badgeIcon} />
      <Text style={styles.badgeLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: appTheme.spacing.md,
  },
  card: {
    overflow: "hidden",
    width: 248,
    minHeight: 246,
    justifyContent: "space-between",
    borderRadius: appTheme.radius.xl,
    backgroundColor: appTheme.colors.background.surfaceMid,
    borderWidth: 1,
    borderColor: "rgba(148, 163, 184, 0.18)",
  },
  cardLocked: {
    opacity: 0.9,
  },
  heroImage: {
    ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(6, 10, 20, 0.54)",
  },
  badges: {
    flexDirection: "row",
    padding: appTheme.spacing.md,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: appTheme.radius.pill,
  },
  badgeHot: {
    backgroundColor: "rgba(248, 113, 113, 0.18)",
  },
  badgeLocked: {
    backgroundColor: "rgba(148, 163, 184, 0.16)",
  },
  badgeReady: {
    backgroundColor: "rgba(56, 189, 248, 0.16)",
  },
  badgeIcon: {
    width: 14,
    height: 14,
  },
  badgeLabel: {
    color: appTheme.colors.text.primary,
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 0.2,
  },
  cardBody: {
    gap: appTheme.spacing.sm,
    padding: appTheme.spacing.lg,
  },
  title: {
    color: appTheme.colors.text.primary,
    fontSize: 22,
    fontWeight: "900",
  },
  subtitle: {
    color: "#dbeafe",
    fontSize: 14,
    lineHeight: 22,
  },
  requirement: {
    color: "#fde68a",
    fontSize: 12,
    fontWeight: "800",
  },
});
