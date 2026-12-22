import type { ThemeId } from "../schema";

export type ThemeCategory = "classic" | "dark" | "neon" | "minimal";

export interface Theme {
  id: ThemeId;
  name: string;
  category: ThemeCategory;
  background: string;
  levels: [string, string, string, string, string];
}

const DARK = "#0D1117";

export const THEMES: Record<ThemeId, Theme> = {
  classic: { id: "classic", name: "Classic Green", category: "classic", background: DARK,
    levels: ["#161B22", "#0E4429", "#006D32", "#26A641", "#39D353"] },
  midnight: { id: "midnight", name: "Midnight", category: "dark", background: DARK,
    levels: ["#161B22", "#1D2D50", "#1E5F74", "#3E8E7E", "#7CD1B8"] },
  neon: { id: "neon", name: "Neon", category: "neon", background: DARK,
    levels: ["#161B22", "#19376D", "#0B60B0", "#00A9FF", "#70F570"] },
  purple: { id: "purple", name: "Purple Haze", category: "dark", background: DARK,
    levels: ["#161B22", "#2D1F45", "#563682", "#8867B6", "#C4A1F5"] },
  sunset: { id: "sunset", name: "Sunset", category: "dark", background: DARK,
    levels: ["#161B22", "#4A1C40", "#9A208C", "#E11299", "#FF9F45"] },
  ocean: { id: "ocean", name: "Ocean", category: "dark", background: DARK,
    levels: ["#161B22", "#0B2447", "#19376D", "#576CBC", "#A5D7E8"] },
  mono: { id: "mono", name: "Monochrome", category: "minimal", background: DARK,
    levels: ["#161B22", "#2E2E36", "#52525E", "#8B8B96", "#F4F4F6"] },
  light: { id: "light", name: "Light Minimal", category: "minimal", background: "#FFFFFF",
    levels: ["#EBEDF0", "#9BE9A8", "#40C463", "#30A14E", "#216E39"] },
};

export const THEME_LIST: Theme[] = Object.values(THEMES);
