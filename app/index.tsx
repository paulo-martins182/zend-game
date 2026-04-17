import { Text, View, StyleSheet, TouchableOpacity, Dimensions, Animated } from "react-native";
import { useEffect, useRef } from "react";
import { useRouter } from "expo-router";
import { Zap, Shield, Wand2 } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");

export default function WelcomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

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
  }, []);

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      {/* Background Glows */}
      <View style={[styles.glow, styles.glowTop]} />
      <View style={[styles.glow, styles.glowBottom]} />

      <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        
        {/* Header Icon / Badge */}
        <View style={styles.badgeContainer}>
          <View style={styles.badge}>
            <Wand2 size={16} color="#38bdf8" />
            <Text style={styles.badgeText}>AI POWERED</Text>
          </View>
        </View>

        {/* Title & Subtitle */}
        <Text style={styles.title}>DS Forge AI</Text>
        <Text style={styles.subtitle}>
          Master new skills through an adaptive, gamified AI learning experience.
        </Text>

        {/* Features / Cards */}
        <View style={styles.featuresContainer}>
          <View style={styles.featureCard}>
            <View style={styles.iconBox}>
              <Zap size={24} color="#a855f7" />
            </View>
            <View style={styles.featureTextContainer}>
              <Text style={styles.featureTitle}>Evolve Your HQ</Text>
              <Text style={styles.featureDesc}>Level up from a Nomad Tent to a mighty Citadel.</Text>
            </View>
          </View>

          <View style={styles.featureCard}>
            <View style={styles.iconBoxSecondary}>
              <Shield size={24} color="#10b981" />
            </View>
            <View style={styles.featureTextContainer}>
              <Text style={styles.featureTitle}>Unlock Skills</Text>
              <Text style={styles.featureDesc}>Gain XP and unleash powerful new capabilities.</Text>
            </View>
          </View>
        </View>

      </Animated.View>

      {/* Action Button */}
      <Animated.View style={[styles.footer, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <TouchableOpacity 
          style={styles.primaryButton}
          activeOpacity={0.8}
          onPress={() => {
            console.log("Start Journey");
          }}
        >
          <Text style={styles.buttonText}>BEGIN JOURNEY</Text>
          <Zap size={20} color="#ffffff" style={{ marginLeft: 8 }} />
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b0c15",
    justifyContent: "space-between",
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
    backgroundColor: "#a855f72a",
  },
  glowBottom: {
    bottom: -150,
    right: -100,
    backgroundColor: "#38bdf82a",
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: height * 0.1,
  },
  badgeContainer: {
    alignItems: "flex-start",
    marginBottom: 24,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#38bdf81a", // 10% opacity cyan
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#1e293b",
  },
  badgeText: {
    color: "#38bdf8",
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 2,
    marginLeft: 6,
  },
  title: {
    fontSize: 40,
    fontWeight: "900",
    letterSpacing: 1,
    color: "#ffffff",
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 18,
    color: "#94a3b8",
    fontWeight: "400",
    lineHeight: 26,
    marginBottom: 40,
  },
  featuresContainer: {
    gap: 20,
  },
  featureCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0f172a",
    padding: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#1e293b",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#a855f71a",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  iconBoxSecondary: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#10b9811a",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  featureTextContainer: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#f8fafc",
    marginBottom: 4,
  },
  featureDesc: {
    fontSize: 14,
    color: "#94a3b8",
    lineHeight: 20,
  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    paddingTop: 16,
  },
  primaryButton: {
    flexDirection: "row",
    backgroundColor: "#a855f7",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#a855f7",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 8,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "900",
    letterSpacing: 2,
  },
});
