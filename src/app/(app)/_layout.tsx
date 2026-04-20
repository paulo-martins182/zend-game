import { useAuth, useUser } from "@clerk/expo";
import { Redirect, Stack } from "expo-router";
import { useEffect } from "react";
import { AuthLoadingScreen } from "@/features/auth/components/auth-loading-screen";
import { syncUserWithDb } from "@/features/auth/utils/user-sync";

export default function AppLayout() {
  const { isLoaded, isSignedIn } = useAuth({ treatPendingAsSignedOut: false });
  const { user } = useUser();

  useEffect(() => {
    if (isSignedIn && user) {
      void syncUserWithDb({
        user,
      }).catch((error) => {
        console.error("[AppLayout] Failed to sync signed-in user.", error);
      });
    }
  }, [isSignedIn, user]);

  if (!isLoaded) {
    return <AuthLoadingScreen />;
  }

  if (!isSignedIn) {
    return <Redirect href="/sign-in" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
