import { ActivityIndicator, StyleSheet, View } from "react-native";
import { appTheme } from "@/src/theme/tokens";

export function AuthLoadingScreen() {
  return (
    <View style={styles.container}>
      <ActivityIndicator color={appTheme.colors.accent.success} size="large" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: appTheme.colors.background.main,
  },
});
