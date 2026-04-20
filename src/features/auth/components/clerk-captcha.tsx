import React from "react";
import { Platform } from "react-native";

export function ClerkCaptcha() {
  if (Platform.OS !== "web") {
    return null;
  }

  return React.createElement("div", {
    id: "clerk-captcha",
    style: { minHeight: 1 },
  }) as React.JSX.Element;
}
