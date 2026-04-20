import { StyleSheet, Text, View } from "react-native";
import { appTheme } from "@/src/theme/tokens";

type AuthAlertProps = {
  message: string;
};

export function AuthAlert({ message }: AuthAlertProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: appTheme.spacing.md,
    paddingVertical: appTheme.spacing.sm,
    backgroundColor: appTheme.colors.overlay.alertTint,
    borderRadius: appTheme.radius.md,
    borderWidth: 1,
    borderColor: appTheme.colors.background.rim,
  },
  text: {
    color: appTheme.colors.text.body,
    fontSize: 13,
    lineHeight: 20,
  },
});
