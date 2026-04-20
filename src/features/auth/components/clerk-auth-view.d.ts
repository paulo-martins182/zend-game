import type { JSX } from "react";

type ClerkAuthMode = "signIn" | "signUp" | "signInOrUp";

export declare function ClerkAuthView(props: {
  mode: ClerkAuthMode;
}): JSX.Element;
