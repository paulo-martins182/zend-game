import { ScrollView, StyleSheet, Text, View } from "react-native";
import { appTheme } from "@/theme/tokens";

export function ForgeCourseScreen() {
  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.eyebrow}>FORGE NEW</Text>
      <Text style={styles.title}>Criar curso</Text>
      <Text style={styles.subtitle}>
        Esta tela fica pronta para o fluxo de criacao. Aqui voce pode conectar form, IA e estrutura
        do curso sem misturar com a Home.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Blueprint inicial</Text>
        <Text style={styles.cardBody}>• Nome do curso</Text>
        <Text style={styles.cardBody}>• Objetivo da campanha</Text>
        <Text style={styles.cardBody}>• Capitulos e lessons</Text>
        <Text style={styles.cardBody}>• Recompensa em XP e coins</Text>
      </View>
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
  card: {
    gap: 10,
    padding: appTheme.spacing.lg,
    marginTop: appTheme.spacing.sm,
    borderRadius: 28,
    backgroundColor: "#111726",
    borderWidth: 1,
    borderColor: "rgba(99, 102, 241, 0.2)",
  },
  cardTitle: {
    color: appTheme.colors.text.primary,
    fontSize: 18,
    fontWeight: "900",
  },
  cardBody: {
    color: appTheme.colors.text.secondary,
    fontSize: 14,
    lineHeight: 22,
  },
});
