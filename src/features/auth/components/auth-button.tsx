import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";
import { appTheme } from "@/src/theme/tokens";

type AuthButtonProps = {
  disabled?: boolean;
  label: string;
  onPress: () => void;
  variant?: "primary" | "secondary";
};

export function AuthButton({
  disabled = false,
  label,
  onPress,
  variant = "primary",
}: AuthButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        variant === "primary" ? styles.primary : styles.secondary,
        pressed && !disabled ? styles.pressed : null,
        disabled ? styles.disabled : null,
      ]}
    >
      {disabled ? (
        <ActivityIndicator
          color={variant === "primary" ? appTheme.colors.text.primary : appTheme.colors.text.body}
          size="small"
        />
      ) : (
        <Text
          style={[
            styles.label,
            variant === "primary" ? styles.primaryLabel : styles.secondaryLabel,
          ]}
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 52,
    borderRadius: appTheme.radius.md,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: appTheme.spacing.lg,
  },
  primary: {
    backgroundColor: appTheme.colors.accent.primary,
    shadowColor: appTheme.colors.accent.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.32,
    shadowRadius: 18,
    elevation: 8,
  },
  secondary: {
    backgroundColor: appTheme.colors.background.surfaceMid,
    borderWidth: 1,
    borderColor: appTheme.colors.background.rim,
  },
  pressed: {
    opacity: 0.9,
  },
  disabled: {
    opacity: 0.7,
  },
  label: {
    fontSize: 15,
    fontWeight: "800",
    letterSpacing: 1,
  },
  primaryLabel: {
    color: appTheme.colors.text.primary,
  },
  secondaryLabel: {
    color: appTheme.colors.text.body,
  },
});
