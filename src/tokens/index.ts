export const themes = {
  "washi": {
    "bg": "#faf9f7",
    "surface": "#ffffff",
    "ink": "#1c1c1c",
    "muted": "#5f5f5f",
    "border": "#e5e2dd",
    "accent": "#4a5d7e",
    "accentHover": "#3b4b68",
    "accentSoft": "#eef1f6",
    "onAccent": "#ffffff",
    "danger": "#b3403a",
    "success": "#3d6b4f",
    "radius": "2px",
    "successSoft": "#e8f0ea",
    "dangerSoft": "#f6e7e5"
  },
  "sumi": {
    "bg": "#161616",
    "surface": "#1f1f1f",
    "ink": "#f4f4f4",
    "muted": "#a8a8a8",
    "border": "#333333",
    "accent": "#8fa8c8",
    "accentHover": "#a7bcd8",
    "accentSoft": "#232b36",
    "onAccent": "#161616",
    "danger": "#e0665f",
    "success": "#6fae83",
    "radius": "2px",
    "successSoft": "#1f2a23",
    "dangerSoft": "#2d1f1e"
  }
} as const
export type ThemeName = keyof typeof themes
export const themeNames = Object.keys(themes) as ThemeName[]
