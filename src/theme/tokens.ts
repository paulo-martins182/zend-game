export const appTheme = {
  colors: {
    background: {
      main: "#0b0c15",
      surfaceLow: "#111827",
      surfaceMid: "#0f172a",
      rim: "#1e293b",
      inset: "#1e293b",
    },
    accent: {
      primary: "#a855f7",
      skill: "#38bdf8",
      success: "#10b981",
      alert: "#fbbf24",
      magic: "#6366f1",
    },
    text: {
      primary: "#ffffff",
      body: "#f8fafc",
      secondary: "#94a3b8",
      muted: "#64748b",
    },
    overlay: {
      primaryGlow: "rgba(168, 85, 247, 0.18)",
      skillGlow: "rgba(56, 189, 248, 0.18)",
      successGlow: "rgba(16, 185, 129, 0.18)",
      primaryTint: "rgba(168, 85, 247, 0.14)",
      skillTint: "rgba(56, 189, 248, 0.14)",
      successTint: "rgba(16, 185, 129, 0.14)",
      alertTint: "rgba(251, 191, 36, 0.14)",
      magicTint: "rgba(99, 102, 241, 0.14)",
    },
  },
  spacing: {
    xs: 8,
    sm: 12,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 40,
  },
  radius: {
    sm: 12,
    md: 16,
    lg: 24,
    xl: 32,
    pill: 999,
  },
  typography: {
    eyebrow: {
      fontSize: 11,
      fontWeight: "900" as const,
      letterSpacing: 2,
    },
    sectionTitle: {
      fontSize: 22,
      fontWeight: "900" as const,
      letterSpacing: 0.5,
    },
    title: {
      fontSize: 32,
      fontWeight: "900" as const,
      letterSpacing: 1,
    },
  },
} as const;
