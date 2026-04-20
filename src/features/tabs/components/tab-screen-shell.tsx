import React, { type ReactNode } from "react";
import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { appTheme } from "@/theme/tokens";
import { AnimatedEntrance } from "./animated-entrance";

type TabScreenShellProps = {
  children: ReactNode;
  eyebrow: string;
  subtitle: string;
  title: string;
};

export function TabScreenShell({ children, eyebrow, subtitle, title }: TabScreenShellProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />

      <View pointerEvents="none" style={[styles.glow, styles.glowTop]} />
      <View pointerEvents="none" style={[styles.glow, styles.glowBottom]} />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + appTheme.spacing.lg,
            paddingBottom: Math.max(insets.bottom, appTheme.spacing.xl),
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <AnimatedEntrance delay={100}>
          <View style={styles.heroCard}>
            <Text style={styles.eyebrow}>{eyebrow}</Text>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
          </View>
        </AnimatedEntrance>

        <View style={styles.body}>
          {React.Children.map(children, (child, index) => (
            <AnimatedEntrance delay={200 + index * 100} key={index}>
              {child}
            </AnimatedEntrance>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: appTheme.colors.background.main,
  },
  glow: {
    position: "absolute",
    width: 340,
    height: 340,
    borderRadius: 170,
  },
  glowTop: {
    top: -150,
    left: -100,
    backgroundColor: appTheme.colors.overlay.primaryGlow,
  },
  glowBottom: {
    right: -110,
    bottom: -160,
    backgroundColor: appTheme.colors.overlay.skillGlow,
  },
  content: {
    gap: appTheme.spacing.lg,
    paddingHorizontal: appTheme.spacing.lg,
  },
  heroCard: {
    gap: appTheme.spacing.sm,
    padding: appTheme.spacing.xl,
    backgroundColor: appTheme.colors.background.surfaceMid,
    borderRadius: appTheme.radius.xl,
    borderWidth: 1,
    borderColor: appTheme.colors.background.rim,
  },
  eyebrow: {
    ...appTheme.typography.eyebrow,
    color: appTheme.colors.accent.skill,
  },
  title: {
    color: appTheme.colors.text.primary,
    fontSize: 34,
    fontWeight: "900",
    letterSpacing: 0.5,
  },
  subtitle: {
    color: appTheme.colors.text.secondary,
    fontSize: 15,
    lineHeight: 24,
  },
  body: {
    gap: appTheme.spacing.md,
  },
});
