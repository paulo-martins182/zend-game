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

import { AnimatedEntrance } from "./components/animated-entrance";
import { LoadingCard } from "./components/loading-card";

export function CampScreen() {
  const { user } = useUser();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [campHome, setCampHome] = useState<CampHomePayload | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (!user?.id) {
      return;
    }

    let isMounted = true;

    const loadHome = async () => {
      try {
        await syncUserWithDb({ user });
        const response = await fetch("/api/camp/home", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ clerkId: user.id }),
        });

        if (!response.ok) {
          throw new Error(`Failed to load home: ${await response.text()}`);
        }

        const payload = (await response.json()) as CampHomePayload;
        if (!isMounted) return;

        setCampHome(payload);

        if (payload.isGeneratingBounties) {
          setIsGenerating(true);
          // Trigger background generation
          fetch("/api/camp/generate-bounties", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ clerkId: user.id }),
          })
            .then((res) => res.json())
            .then((newPayload) => {
              if (isMounted) {
                setCampHome(newPayload);
                setIsGenerating(false);
              }
            })
            .catch((err) => {
              console.error("[CampScreen] Background generation failed", err);
              if (isMounted) setIsGenerating(false);
            });
        }
      } catch (error) {
        console.error("[CampScreen] Failed to load camp home.", error);
      }
    };

    void loadHome();

    return () => {
      isMounted = false;
    };
  }, [user?.id]);

  const isLoading = !campHome;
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
  const dailyBounties = campHome
    ? mapDailyBounties(campHome.dailyBounties)
    : campHomeFallback.dailyBounties;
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
        {isLoading ? (
          <>
            <LoadingCard height={110} />
            <LoadingCard height={200} />
            <LoadingCard height={180} />
          </>
        ) : (
          <>
            <AnimatedEntrance delay={100}>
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
            </AnimatedEntrance>

            <AnimatedEntrance delay={200}>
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
            </AnimatedEntrance>

            <AnimatedEntrance delay={300}>
              <DailyBounties
                expiresAt={campHome?.dailyBountiesExpiresAt}
                isGenerating={isGenerating}
                items={dailyBounties}
              />
            </AnimatedEntrance>

            <AnimatedEntrance delay={400}>
              <SectionHeader
                icon={campSectionIcons.realms}
                subtitle="Explore os proximos mundos de aprendizado, desbloqueie trilhas e escolha o proximo desafio."
                title="Reinos Desbloqueaveis"
              />
              <UnlockableRealms items={realms} />
            </AnimatedEntrance>

            <AnimatedEntrance delay={500}>
              <SectionHeader
                icon={campSectionIcons.trophies}
                subtitle="Seus emblemas mais recentes ficam aqui para reforcar progresso, ritmo e precisao."
                title="Gabinete de Trofeus"
              />
              <TrophyCabinet items={trophies} />
            </AnimatedEntrance>
          </>
        )}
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
