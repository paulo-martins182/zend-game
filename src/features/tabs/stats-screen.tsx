import { TabCard } from "./components/tab-card";
import { TabScreenShell } from "./components/tab-screen-shell";

export function StatsScreen() {
  return (
    <TabScreenShell
      eyebrow="SIGNALS"
      subtitle="Stats translate activity into signal. Keep retention, streaks, and completion visible at a glance."
      title="Stats"
    >
      <TabCard
        eyebrow="RETENTION"
        title="Review stability"
        description="Measure how well recent lessons are sticking after the learner leaves the immediate session."
        value="82%"
      />
      <TabCard
        eyebrow="CONSISTENCY"
        title="Active streak"
        description="A simple streak metric helps learners understand whether their rhythm is holding."
        value="12d"
      />
      <TabCard
        eyebrow="PROGRESS"
        title="Completion pulse"
        description="Summarize how much of the current roadmap is already complete and where the drop-off begins."
        value="64%"
      />
    </TabScreenShell>
  );
}
