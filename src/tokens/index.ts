export const themes = {
  "washi": {
    "bg": "#ffffff",
    "surface": "#f6f7f8",
    "ink": "#22262b",
    "muted": "#575d65",
    "border": "#e4e7ea",
    "accent": "#4a5d7e",
    "accentHover": "#3b4b68",
    "accentSoft": "#edf0f5",
    "onAccent": "#ffffff",
    "danger": "#b3403a",
    "success": "#3d6b4f",
    "radius": "2px",
    "successSoft": "#e7efe9",
    "dangerSoft": "#f6e7e5"
  },
  "sumi": {
    "bg": "#14161a",
    "surface": "#1b1e23",
    "ink": "#eceef1",
    "muted": "#9aa1ab",
    "border": "#2b3037",
    "accent": "#8fa8c8",
    "accentHover": "#a7bcd8",
    "accentSoft": "#212a36",
    "onAccent": "#14161a",
    "danger": "#e0665f",
    "success": "#6fae83",
    "radius": "2px",
    "successSoft": "#1d2a23",
    "dangerSoft": "#2d1f1e"
  }
} as const
export type ThemeName = keyof typeof themes
export const themeNames = Object.keys(themes) as ThemeName[]
