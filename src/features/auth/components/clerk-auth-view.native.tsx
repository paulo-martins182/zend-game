import { AuthView } from "@clerk/expo/native";

type ClerkAuthMode = "signIn" | "signUp";

type ClerkAuthViewProps = {
  mode: ClerkAuthMode;
};

export function ClerkAuthView({ mode }: ClerkAuthViewProps) {
  return <AuthView mode={mode} />;
}
