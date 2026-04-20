import { AuthView } from "@clerk/expo/native";

type ClerkAuthMode = "signIn" | "signUp" | "signInOrUp";

type ClerkAuthViewProps = {
  mode: ClerkAuthMode;
};

export function ClerkAuthView({ mode }: ClerkAuthViewProps) {
  return <AuthView mode={mode} />;
}
