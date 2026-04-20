import { useAuth } from "@clerk/expo";
import { useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Zap } from "lucide-react-native";
import { useEffect, useRef } from "react";
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { FeatureCard } from "./components/feature-card";
import { welcomeBadge, welcomeFeatures } from "./content";
import { appTheme } from "@/src/theme/tokens";

export function WelcomeScreen() {
  const { isLoaded, isSignedIn } = useAuth();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const BadgeIcon = welcomeBadge.icon;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top,
          paddingBottom: Math.max(insets.bottom, appTheme.spacing.md),
        },
      ]}
    >
      <StatusBar style="light" />

      <View pointerEvents="none" style={[styles.glow, styles.glowTop]} />
      <View pointerEvents="none" style={[styles.glow, styles.glowBottom]} />

      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            paddingTop: Math.max(height * 0.1, appTheme.spacing.xxl),
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <View style={styles.badgeContainer}>
          <View style={styles.badge}>
            <BadgeIcon color={welcomeBadge.accentColor} size={16} strokeWidth={2.2} />
            <Text style={styles.badgeText}>{welcomeBadge.label}</Text>
          </View>
        </View>

        <Text style={styles.title}>DS Forge AI</Text>
        <Text style={styles.subtitle}>
          Domine novas habilidades com uma experiencia de aprendizado adaptativa,
          gamificada e guiada por IA.
        </Text>

        <View style={styles.featuresContainer}>
          {welcomeFeatures.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </View>
      </Animated.View>

      <Animated.View
        style={[
          styles.footer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          },
        ]}
      >
        <Pressable
          accessibilityLabel="Iniciar jornada"
          accessibilityRole="button"
          onPress={() => {
            if (!isLoaded) {
              return;
            }

            router.push(isSignedIn ? "/dashboard" : "/sign-in");
          }}
          style={({ pressed }) => [styles.primaryButton, pressed && styles.primaryButtonPressed]}
        >
          <Text style={styles.buttonText}>INICIAR JORNADA</Text>
          <Zap color={appTheme.colors.text.primary} size={20} strokeWidth={2.4} />
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    backgroundColor: appTheme.colors.background.main,
  },
  glow: {
    position: "absolute",
    width: 400,
    height: 400,
    borderRadius: 200,
  },
  glowTop: {
    top: -150,
    left: -100,
    backgroundColor: appTheme.colors.overlay.primaryGlow,
  },
  glowBottom: {
    right: -100,
    bottom: -150,
    backgroundColor: appTheme.colors.overlay.skillGlow,
  },
  content: {
    flex: 1,
    paddingHorizontal: appTheme.spacing.lg,
  },
  badgeContainer: {
    alignItems: "flex-start",
    marginBottom: appTheme.spacing.lg,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: appTheme.spacing.sm,
    paddingVertical: 6,
    backgroundColor: welcomeBadge.accentTint,
    borderRadius: appTheme.radius.sm,
    borderWidth: 1,
    borderColor: appTheme.colors.background.rim,
  },
  badgeText: {
    ...appTheme.typography.eyebrow,
    marginLeft: 6,
    color: welcomeBadge.accentColor,
  },
  title: {
    color: appTheme.colors.text.primary,
    fontSize: 40,
    fontWeight: "900",
    letterSpacing: 1,
    marginBottom: appTheme.spacing.md,
    textAlign: "center",
  },
  subtitle: {
    color: appTheme.colors.text.secondary,
    fontSize: 18,
    fontWeight: "400",
    lineHeight: 26,
    marginBottom: appTheme.spacing.xxl,
    textAlign: "center",
  },
  featuresContainer: {
    gap: 20,
  },
  footer: {
    paddingHorizontal: appTheme.spacing.lg,
    paddingTop: appTheme.spacing.md,
    paddingBottom: appTheme.spacing.md,
  },
  primaryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 18,
    borderRadius: appTheme.radius.md,
    backgroundColor: appTheme.colors.accent.primary,
    shadowColor: appTheme.colors.accent.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 8,
  },
  primaryButtonPressed: {
    opacity: 0.9,
  },
  buttonText: {
    color: appTheme.colors.text.primary,
    fontSize: 16,
    fontWeight: "900",
    letterSpacing: 2,
  },
});
