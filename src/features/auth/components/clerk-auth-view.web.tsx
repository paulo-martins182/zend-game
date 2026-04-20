import { SignIn, SignUp } from "@clerk/expo/web";

type ClerkAuthMode = "signIn" | "signUp";

type ClerkAuthViewProps = {
  mode: ClerkAuthMode;
};

export function ClerkAuthView({ mode }: ClerkAuthViewProps) {
  if (mode === "signIn") {
    return <SignIn />;
  }

  return <SignUp />;
}
