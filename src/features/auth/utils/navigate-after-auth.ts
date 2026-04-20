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

    const destination = decorateUrl("/camp");

    if (destination.startsWith("http")) {
      router.replace("/camp");
      return;
    }

    router.replace(destination as Href);
  };
}
