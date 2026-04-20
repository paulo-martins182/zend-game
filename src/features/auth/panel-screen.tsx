import { useAuth, useUser } from "@clerk/expo";
import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { AuthButton } from "./components/auth-button";
import { AuthShell } from "./components/auth-shell";
import { appTheme } from "@/src/theme/tokens";

export function PanelScreen() {
  const { signOut } = useAuth();
  const { user } = useUser();

  return (
    <AuthShell
      eyebrow="AREA AUTENTICADA"
      subtitle="Sua sessao Clerk esta ativa. Este painel pode evoluir para onboarding, perfil e progresso."
      title="Painel do usuario"
      footer={
        <View style={styles.footerBlock}>
          <Text style={styles.footerText}>Deseja voltar para a tela inicial?</Text>
          <Link href="/" style={styles.footerLink}>
            Abrir tela inicial
          </Link>
        </View>
      }
    >
      <View style={styles.infoCard}>
        <Text style={styles.infoLabel}>Email</Text>
        <Text style={styles.infoValue}>
          {user?.primaryEmailAddress?.emailAddress ?? "Nao informado"}
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoLabel}>Nome</Text>
        <Text style={styles.infoValue}>
          {user?.fullName ?? user?.username ?? "Usuario autenticado"}
        </Text>
      </View>

      <AuthButton
        label="Sair da conta"
        onPress={() => {
          void signOut();
        }}
        variant="secondary"
      />
    </AuthShell>
  );
}

const styles = StyleSheet.create({
  infoCard: {
    padding: appTheme.spacing.md,
    backgroundColor: appTheme.colors.background.surfaceMid,
    borderRadius: appTheme.radius.lg,
    borderWidth: 1,
    borderColor: appTheme.colors.background.rim,
    gap: 6,
  },
  infoLabel: {
    color: appTheme.colors.text.secondary,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.4,
  },
  infoValue: {
    color: appTheme.colors.text.primary,
    fontSize: 16,
    fontWeight: "700",
  },
  footerBlock: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },
  footerText: {
    color: appTheme.colors.text.secondary,
    fontSize: 13,
  },
  footerLink: {
    color: appTheme.colors.accent.skill,
    fontSize: 13,
    fontWeight: "700",
  },
});
