import { Platform, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ClerkAuthView } from "./components/clerk-auth-view";
import { appTheme } from "@/theme/tokens";

export function SignInScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={["bottom", "left", "right", "top"]}>
      <View style={styles.content}>
        <ClerkAuthView mode={Platform.OS === "web" ? "signIn" : "signInOrUp"} />
      </View>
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
});
