import { useUser } from "@clerk/expo";
import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  activeQuest,
  campPlayer,
  campSectionIcons,
  dailyBounties,
  realms,
  trophies,
} from "./camp-content";
import { ActiveQuestCard } from "./components/active-quest-card";
import { DailyBounties } from "./components/daily-bounties";
import { PlayerCard } from "./components/player-card";
import { SectionHeader } from "./components/section-header";
import { TrophyCabinet } from "./components/trophy-cabinet";
import { UnlockableRealms } from "./components/unlockable-realms";
import { appTheme } from "@/theme/tokens";

export function CampScreen() {
  const { user } = useUser();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const playerName = user?.firstName ?? user?.username ?? user?.fullName ?? "Aventureiro";
  const playerHandle = user?.primaryEmailAddress?.emailAddress ?? "@dsforge.ai";
  const playerAvatar = user?.imageUrl ?? campPlayer.avatar;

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
          handle={playerHandle}
          level={campPlayer.level}
          levelTitle={campPlayer.levelTitle}
          playerName={playerName}
          rankLabel={campPlayer.rankLabel}
          streakDays={campPlayer.streakDays}
          xpCurrent={campPlayer.xpCurrent}
          xpTarget={campPlayer.xpTarget}
        />

        <SectionHeader
          icon={campSectionIcons.quest}
          subtitle="Retome a jornada principal, colete XP e destrave a proxima recompensa."
          title="Missao Ativa"
        />
        <ActiveQuestCard
          chapter={activeQuest.chapter}
          description={activeQuest.description}
          onPress={() => {
            router.push("/quests");
          }}
          progress={activeQuest.progress}
          questTitle={activeQuest.questTitle}
          rewardLabel={activeQuest.rewardLabel}
          rewardValue={activeQuest.rewardValue}
          rewardVisual={activeQuest.rewardVisual}
          visual={activeQuest.visual}
        />

        <SectionHeader
          icon={campSectionIcons.bounties}
          subtitle="Tres acoes rapidas para manter a sequencia, ganhar moedas e acelerar seu nivel."
          title="Recompensas Diarias"
        />
        <DailyBounties items={dailyBounties} />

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
