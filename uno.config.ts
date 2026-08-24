import { defineConfig, presetUno, presetTypography } from "unocss";

export default defineConfig({
  presets: [presetUno(), presetTypography()],
  theme: {
    colors: {
      paper: {
        0: "#FDFBF7",
        5: "#F8F5F0",
        10: "#F0EDE6",
        20: "#E8E4DC",
      },
      ink: {
        0: "#1A1916",
        10: "#3D3B36",
        20: "#5C5950",
        30: "#8A8679",
      },
      amber: {
        DEFAULT: "#E8A820",
        dim: "#C48B1A",
      },
      grammar: "#2563EB",
      golem: "#7C3AED",
      alive: "#059669",
      refusal: "#DC2626",
    },
    fontFamily: {
      sans: "'IBM Plex Sans', system-ui, sans-serif",
      serif: "'Instrument Serif', Georgia, serif",
      mono: "'IBM Plex Mono', ui-monospace, monospace",
    },
    spacing: {
      "8u": "8px",
    },
    borderRadius: {
      sm: "2px",
      md: "4px",
      lg: "6px",
    },
  },
  shortcuts: {
    "face-chrome":
      "bg-paper-5 text-ink-0 font-sans text-xs leading-none",
    "face-panel":
      "bg-paper-10 border border-paper-20 rounded-md",
    "face-row":
      "h-6 px-2 flex items-center gap-2 text-xs",
    "face-btn":
      "h-6 px-2 flex items-center justify-center text-xs rounded-sm hover:bg-paper-20 transition-colors",
    "face-strip":
      "h-5 px-2 flex items-center bg-paper-0 text-ink-20 font-mono text-[10px] border-t border-paper-20",
  },
});
