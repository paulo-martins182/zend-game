import { TabCard } from "./components/tab-card";
import { TabScreenShell } from "./components/tab-screen-shell";

export function QuestsScreen() {
  return (
    <TabScreenShell
      eyebrow="MISSIONS"
      subtitle="Quests are the execution layer. Break long goals into clear runs, boss fights, and checkpoints."
      title="Quests"
    >
      <TabCard
        eyebrow="MAIN QUEST"
        title="Deep work sprint"
        description="Reserve the biggest quest slot for the work that actually moves the learner to the next level."
        value="48m"
      />
      <TabCard
        eyebrow="SIDE QUEST"
        title="Daily reinforcement"
        description="Short review loops, recap cards, and quick drills belong here so the backlog stays alive."
      />
      <TabCard
        eyebrow="BOSS"
        title="Weekly challenge"
        description="Use a high-friction objective to validate whether the current knowledge is usable under pressure."
      />
    </TabScreenShell>
  );
}
