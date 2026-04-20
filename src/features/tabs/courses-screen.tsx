import { Image } from "expo-image";
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { appTheme } from "@/theme/tokens";

const courseCards = [
  {
    id: "react-native-realm",
    title: "React Native Realm",
    subtitle: "Interfaces, navegacao e animacoes para sua campanha principal.",
    chapters: "6 capitulos",
    reward: "320 XP",
    visual: require("../../../assets/images/citadel.png"),
  },
  {
    id: "typescript-forge",
    title: "TypeScript Forge",
    subtitle: "Tipagem forte, contratos e seguranca para evoluir a build.",
    chapters: "5 capitulos",
    reward: "260 XP",
    visual: require("../../../assets/images/fortress.png"),
  },
  {
    id: "ai-agent-outpost",
    title: "AI Agent Outpost",
    subtitle: "Fluxos com agentes, automacoes e IA aplicada ao produto.",
    chapters: "4 capitulos",
    reward: "280 XP",
    visual: require("../../../assets/images/outpost.png"),
  },
] as const;

import { AnimatedEntrance } from "./components/animated-entrance";

export function CoursesScreen() {
  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <AnimatedEntrance delay={100}>
        <Text style={styles.eyebrow}>COURSES</Text>
        <Text style={styles.title}>Explore cursos</Text>
        <Text style={styles.subtitle}>
          Escolha uma nova jornada para iniciar sua progressao e preencher a quest atual.
        </Text>
      </AnimatedEntrance>

      <View style={styles.list}>
        {courseCards.map((course, index) => (
          <AnimatedEntrance delay={200 + index * 100} key={course.id}>
            <View style={styles.card}>
              <Image contentFit="contain" source={course.visual} style={styles.visual} />
              <View style={styles.cardCopy}>
                <Text style={styles.cardTitle}>{course.title}</Text>
                <Text style={styles.cardSubtitle}>{course.subtitle}</Text>
                <Text style={styles.cardMeta}>
                  {course.chapters} • {course.reward}
                </Text>
              </View>
            </View>
          </AnimatedEntrance>
        ))}
      </View>

      <AnimatedEntrance delay={600}>
        <Pressable onPress={() => router.push("/forge-course")} style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Forge new course</Text>
        </Pressable>
      </AnimatedEntrance>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: appTheme.spacing.md,
    padding: appTheme.spacing.lg,
    paddingBottom: 160,
  },
  eyebrow: {
    ...appTheme.typography.eyebrow,
    color: "#8b5cf6",
  },
  title: {
    color: appTheme.colors.text.primary,
    fontSize: 32,
    fontWeight: "900",
  },
  subtitle: {
    color: appTheme.colors.text.secondary,
    fontSize: 15,
    lineHeight: 24,
  },
  list: {
    gap: appTheme.spacing.md,
    marginTop: appTheme.spacing.sm,
  },
  card: {
    flexDirection: "row",
    gap: appTheme.spacing.md,
    padding: appTheme.spacing.md,
    backgroundColor: "#111726",
    borderWidth: 1,
    borderColor: "rgba(139, 92, 246, 0.18)",
    borderRadius: 26,
  },
  visual: {
    width: 72,
    height: 72,
  },
  cardCopy: {
    flex: 1,
    gap: 6,
  },
  cardTitle: {
    color: appTheme.colors.text.primary,
    fontSize: 18,
    fontWeight: "900",
  },
  cardSubtitle: {
    color: appTheme.colors.text.secondary,
    fontSize: 13,
    lineHeight: 20,
  },
  cardMeta: {
    color: "#c4b5fd",
    fontSize: 12,
    fontWeight: "800",
  },
  primaryButton: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    marginTop: appTheme.spacing.sm,
    borderRadius: appTheme.radius.pill,
    backgroundColor: "#5b5cf6",
  },
  primaryButtonText: {
    color: appTheme.colors.text.primary,
    fontSize: 15,
    fontWeight: "900",
    letterSpacing: 0.4,
  },
});
