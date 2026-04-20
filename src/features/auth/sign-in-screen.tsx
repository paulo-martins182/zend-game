import { useAuth } from "@clerk/expo";
import { Link, useRouter } from "expo-router";
import { useEffect } from "react";
import { Platform, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AuthLoadingScreen } from "./components/auth-loading-screen";
import { ClerkAuthView } from "./components/clerk-auth-view";
import { appTheme } from "@/src/theme/tokens";

export function SignInScreen() {
  const { isLoaded, isSignedIn } = useAuth({ treatPendingAsSignedOut: false });
  const router = useRouter();

  useEffect(() => {
    if (isSignedIn) {
      router.replace("/dashboard");
    }
  }, [isSignedIn, router]);

  if (!isLoaded) {
    return <AuthLoadingScreen />;
  }

  return (
    <SafeAreaView style={styles.screen} edges={["bottom", "left", "right", "top"]}>
      <View style={styles.content}>
        <ClerkAuthView mode="signIn" />
      </View>

      {Platform.OS !== "web" ? (
        <View style={styles.footer}>
          <Text style={styles.footerText}>Ainda nao tem conta?</Text>
          <Link href="/sign-up" style={styles.footerLink}>
            Criar conta
          </Link>
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: appTheme.colors.background.main,
  },
  content: {
    flex: 1,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: appTheme.spacing.sm,
    paddingHorizontal: appTheme.spacing.lg,
    paddingBottom: appTheme.spacing.lg,
    backgroundColor: appTheme.colors.background.main,
  },
  footerText: {
    color: appTheme.colors.text.secondary,
    fontSize: 14,
  },
  footerLink: {
    color: appTheme.colors.accent.skill,
    fontSize: 14,
    fontWeight: "800",
  },
});
