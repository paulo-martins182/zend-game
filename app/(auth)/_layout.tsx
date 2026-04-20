import { useAuth } from "@clerk/expo";
import { Redirect, Stack } from "expo-router";
import { AuthLoadingScreen } from "@/src/features/auth/components/auth-loading-screen";

export default function AuthLayout() {
  const { isLoaded, isSignedIn } = useAuth({ treatPendingAsSignedOut: false });

  if (!isLoaded) {
    return <AuthLoadingScreen />;
  }

  if (isSignedIn) {
    return <Redirect href="/dashboard" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
