import { useAuth, useUser } from "@clerk/expo";
import { Redirect, Tabs } from "expo-router";
import { ChartColumnBig, CircleUserRound, ScrollText, Tent } from "lucide-react-native";
import { useEffect } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AuthLoadingScreen } from "@/features/auth/components/auth-loading-screen";
import { syncUserWithDb } from "@/features/auth/utils/user-sync";
import { appTheme } from "@/theme/tokens";

export default function AppLayout() {
  const { isLoaded, isSignedIn } = useAuth({ treatPendingAsSignedOut: false });
  const { user } = useUser();
  const insets = useSafeAreaInsets();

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

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        animation: "fade",
        tabBarActiveTintColor: appTheme.colors.accent.skill,
        tabBarInactiveTintColor: appTheme.colors.text.muted,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "800",
          letterSpacing: 0.3,
        },
        tabBarStyle: {
          position: "absolute",
          left: appTheme.spacing.lg,
          right: appTheme.spacing.lg,
          bottom: Math.max(insets.bottom, appTheme.spacing.sm),
          height: 78,
          paddingTop: 10,
          paddingBottom: 10,
          paddingHorizontal: 10,
          backgroundColor: appTheme.colors.background.surfaceLow,
          borderWidth: 1,
          borderTopWidth: 1,
          borderColor: appTheme.colors.background.rim,
          borderRadius: appTheme.radius.xl,
          shadowColor: "#000000",
          shadowOffset: { width: 0, height: 12 },
          shadowOpacity: 0.28,
          shadowRadius: 24,
          elevation: 18,
        },
        tabBarItemStyle: {
          borderRadius: appTheme.radius.lg,
        },
        sceneStyle: {
          backgroundColor: appTheme.colors.background.main,
          paddingBottom: 110,
        },
      }}
    >
      <Tabs.Screen
        name="camp"
        options={{
          title: "Camp",
          tabBarIcon: ({ color, size }) => <Tent color={color} size={size} strokeWidth={2.2} />,
        }}
      />
      <Tabs.Screen
        name="quests"
        options={{
          title: "Quests",
          tabBarIcon: ({ color, size }) => (
            <ScrollText color={color} size={size} strokeWidth={2.2} />
          ),
        }}
      />
      <Tabs.Screen
        name="stats"
        options={{
          title: "Stats",
          tabBarIcon: ({ color, size }) => (
            <ChartColumnBig color={color} size={size} strokeWidth={2.2} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <CircleUserRound color={color} size={size} strokeWidth={2.2} />
          ),
        }}
      />
      <Tabs.Screen
        name="dashboard"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="courses"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="forge-course"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
