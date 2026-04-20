import type { Href, Router } from "expo-router";

type NavigateArgs = {
  decorateUrl: (path: string) => string;
  session?: {
    currentTask?: {
      key?: string;
    } | null;
  } | null;
};

export function navigateAfterAuth(router: Router) {
  return ({ decorateUrl, session }: NavigateArgs) => {
    if (session?.currentTask?.key) {
      console.log("Clerk session task pendente:", session.currentTask.key);
    }

    const destination = decorateUrl("/dashboard");

    if (destination.startsWith("http")) {
      router.replace("/dashboard");
      return;
    }

    router.replace(destination as Href);
  };
}
