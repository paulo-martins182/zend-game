import type { ReactNode } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { appTheme } from "@/src/theme/tokens";

type AuthShellProps = {
  children: ReactNode;
  footer?: ReactNode;
  eyebrow: string;
  subtitle: string;
  title: string;
};

export function AuthShell({ children, eyebrow, footer, subtitle, title }: AuthShellProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />

      <View pointerEvents="none" style={[styles.glow, styles.glowTop]} />
      <View pointerEvents="none" style={[styles.glow, styles.glowBottom]} />

      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingTop: insets.top + appTheme.spacing.xl,
            paddingBottom: Math.max(insets.bottom, appTheme.spacing.xl),
          },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <Text style={styles.eyebrow}>{eyebrow}</Text>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>

          <View style={styles.body}>{children}</View>

          {footer ? <View style={styles.footer}>{footer}</View> : null}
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
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: appTheme.spacing.lg,
  },
  glow: {
    position: "absolute",
    width: 320,
    height: 320,
    borderRadius: 160,
  },
  glowTop: {
    top: -120,
    left: -70,
    backgroundColor: appTheme.colors.overlay.primaryGlow,
  },
  glowBottom: {
    right: -90,
    bottom: -140,
    backgroundColor: appTheme.colors.overlay.skillGlow,
  },
  card: {
    padding: appTheme.spacing.xl,
    backgroundColor: appTheme.colors.background.surfaceLow,
    borderRadius: appTheme.radius.xl,
    borderWidth: 1,
    borderColor: appTheme.colors.background.rim,
    shadowColor: appTheme.colors.accent.primary,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18,
    shadowRadius: 24,
    elevation: 8,
  },
  eyebrow: {
    ...appTheme.typography.eyebrow,
    color: appTheme.colors.accent.skill,
    marginBottom: appTheme.spacing.md,
  },
  title: {
    color: appTheme.colors.text.primary,
    fontSize: 32,
    fontWeight: "900",
    lineHeight: 38,
    marginBottom: appTheme.spacing.sm,
  },
  subtitle: {
    color: appTheme.colors.text.secondary,
    fontSize: 15,
    lineHeight: 24,
  },
  body: {
    marginTop: appTheme.spacing.xl,
    gap: appTheme.spacing.md,
  },
  footer: {
    marginTop: appTheme.spacing.lg,
  },
});
