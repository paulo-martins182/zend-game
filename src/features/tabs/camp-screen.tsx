import type { CampHomePayload } from "@/contracts/camp/home";
import { useUser } from "@clerk/expo";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  campAssetMap,
  campHomeFallback,
  campSectionIcons,
  mapDailyBounties,
  mapRealms,
  mapTrophies,
} from "./camp-content";
import { ActiveQuestCard } from "./components/active-quest-card";
import { DailyBounties } from "./components/daily-bounties";
import { PlayerCard } from "./components/player-card";
import { SectionHeader } from "./components/section-header";
import { TrophyCabinet } from "./components/trophy-cabinet";
import { UnlockableRealms } from "./components/unlockable-realms";
import { syncUserWithDb } from "@/features/auth/utils/user-sync";
import { appTheme } from "@/theme/tokens";

export function CampScreen() {
  const { user } = useUser();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [campHome, setCampHome] = useState<CampHomePayload | null>(null);

  useEffect(() => {
    if (!user?.id) {
      return;
    }

    let isMounted = true;

    void syncUserWithDb({ user })
      .then(() =>
        fetch("/api/camp/home", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            clerkId: user.id,
          }),
        }),
      )
      .then(async (response) => {
        if (!response.ok) {
          const responseText = await response.text();
          throw new Error(
            `[CampScreen] Failed to load home with status ${response.status}: ${responseText}`,
          );
        }

        return (await response.json()) as CampHomePayload;
      })
      .then((payload) => {
        if (isMounted) {
          setCampHome(payload);
        }
      })
      .catch((error) => {
        console.error("[CampScreen] Failed to load camp home.", error);
      });

    return () => {
      isMounted = false;
    };
  }, [user?.id]);

  const player = campHome?.player ?? campHomeFallback.player;
  const activeQuest = campHome
    ? {
        ...campHome.activeQuest,
        rewardVisual: campAssetMap[campHome.activeQuest.rewardVisualKey],
        visual: campAssetMap[campHome.activeQuest.visualKey],
      }
    : campHomeFallback.activeQuest;
  const activeQuestEmptyStateLabel =
    "emptyStateLabel" in activeQuest ? activeQuest.emptyStateLabel : undefined;
  const dailyBounties = campHome ? mapDailyBounties(campHome.dailyBounties) : campHomeFallback.dailyBounties;
  const realms = campHome ? mapRealms(campHome.realms) : campHomeFallback.realms;
  const trophies = campHome ? mapTrophies(campHome.trophies) : campHomeFallback.trophies;
  const playerAvatar = player.avatarUrl ?? user?.imageUrl ?? campHomeFallback.player.avatar;

  return (
    <View style={styles.screen}>
      <View pointerEvents="none" style={[styles.glow, styles.glowPrimary]} />
      <View pointerEvents="none" style={[styles.glow, styles.glowSkill]} />
      <View pointerEvents="none" style={[styles.glow, styles.glowLoot]} />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingTop: insets.top + appTheme.spacing.lg,
            paddingBottom: Math.max(insets.bottom, 128),
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <PlayerCard
          avatar={playerAvatar}
          bonusXp={player.bonusXp}
          handle={player.handle}
          level={player.level}
          levelTitle={player.levelTitle}
          playerName={player.playerName}
          rankLabel={player.rankLabel}
          streakDays={player.streakDays}
          xpCurrent={player.xpCurrent}
          xpTarget={player.xpTarget}
        />

        <ActiveQuestCard
          chapter={activeQuest.chapter}
          description={activeQuest.description}
          emptyStateLabel={activeQuestEmptyStateLabel}
          onCreateCourse={() => {
            router.push("/forge-course");
          }}
          onExploreCourses={() => {
            router.push("/courses");
          }}
          onPress={() => {
            router.push("/quests");
          }}
          progress={activeQuest.progress}
          questTitle={activeQuest.questTitle}
          rewardLabel={activeQuest.rewardLabel}
          rewardValue={activeQuest.rewardValue}
          rewardVisual={activeQuest.rewardVisual}
          state={activeQuest.state}
          visual={activeQuest.visual}
        />

        <DailyBounties expiresAt={campHome?.dailyBountiesExpiresAt} items={dailyBounties} />

        <SectionHeader
          icon={campSectionIcons.realms}
          subtitle="Explore os proximos mundos de aprendizado, desbloqueie trilhas e escolha o proximo desafio."
          title="Reinos Desbloqueaveis"
        />
        <UnlockableRealms items={realms} />

        <SectionHeader
          icon={campSectionIcons.trophies}
          subtitle="Seus emblemas mais recentes ficam aqui para reforcar progresso, ritmo e precisao."
          title="Gabinete de Trofeus"
        />
        <TrophyCabinet items={trophies} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: appTheme.colors.background.main,
  },
  glow: {
    position: "absolute",
    borderRadius: appTheme.radius.pill,
  },
  glowPrimary: {
    top: -120,
    right: -40,
    width: 260,
    height: 260,
    backgroundColor: "rgba(168, 85, 247, 0.22)",
  },
  glowSkill: {
    top: 140,
    left: -100,
    width: 240,
    height: 240,
    backgroundColor: "rgba(56, 189, 248, 0.16)",
  },
  glowLoot: {
    bottom: -120,
    right: -60,
    width: 220,
    height: 220,
    backgroundColor: "rgba(251, 191, 36, 0.12)",
  },
  content: {
    gap: appTheme.spacing.lg,
    paddingHorizontal: appTheme.spacing.lg,
  },
});
