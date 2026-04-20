import { SignIn, SignUp } from "@clerk/expo/web";

type ClerkAuthMode = "signIn" | "signUp" | "signInOrUp";

type ClerkAuthViewProps = {
  mode: ClerkAuthMode;
};

export function ClerkAuthView({ mode }: ClerkAuthViewProps) {
  if (mode === "signUp") {
    return <SignUp />;
  }

  return <SignIn />;
}
