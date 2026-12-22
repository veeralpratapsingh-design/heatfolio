// Shared types and validation of everything that arrives in a URL.
import { z } from "zod";

export type Level = 0 | 1 | 2 | 3 | 4;

export interface Day {
  date: string; // YYYY-MM-DD
  count: number;
  level: Level;
  weekday: number; // 0 = Sunday
}

export interface ContributionData {
  username: string;
  total: number;
  weeks: Day[][];
}

export type ThemeId =
  | "classic" | "midnight" | "neon" | "purple"
  | "sunset" | "ocean" | "mono" | "light";

export type Shape = "square" | "rounded" | "circle";

/** "6m", "1y" or a calendar year such as "2026" */
export type Range = "6m" | "1y" | `${number}`;

export interface GraphSettings {
  theme: ThemeId;
  bg?: string; // 6-digit hex without "#", or "transparent"
  colors?: string[]; // five hex values: level 0 to level 4
  size: number;
  gap: number;
  radius: number;
  shape: Shape;
  range: Range;
  labels: boolean;
  legend: boolean;
}

export const DEFAULT_SETTINGS: GraphSettings = {
  theme: "classic",
  size: 12,
  gap: 4,
  radius: 3,
  shape: "rounded",
  range: "1y",
  labels: true,
  legend: true,
};

export const USERNAME = /^[a-zA-Z0-9][a-zA-Z0-9-]{0,38}$/;

const hex = z.string().regex(/^[0-9a-fA-F]{6}$/);
const int = (min: number, max: number) =>
  z.string().regex(/^\d{1,2}$/).transform(Number).pipe(z.number().min(min).max(max));
const flag = z.enum(["0", "1"]).transform((v) => v === "1");

const range = z.custom<Range>((v) => {
  if (v === "6m" || v === "1y") return true;
  if (typeof v !== "string" || !/^\d{4}$/.test(v)) return false;
  return Number(v) >= 2008 && Number(v) <= new Date().getUTCFullYear();
});

/** Unknown parameters are rejected so they cannot create extra cache entries. */
export const querySchema = z.strictObject({
  theme: z.enum(["classic", "midnight", "neon", "purple", "sunset", "ocean", "mono", "light"]).optional(),
  bg: z.union([hex, z.literal("transparent")]).optional(),
  colors: z
    .string()
    .transform((v) => v.split(","))
    .pipe(z.array(hex).length(5))
    .optional(),
  size: int(8, 18).optional(),
  gap: int(2, 8).optional(),
  radius: int(0, 8).optional(),
  shape: z.enum(["square", "rounded", "circle"]).optional(),
  range: range.optional(),
  labels: flag.optional(),
  legend: flag.optional(),
  format: z.enum(["svg", "json"]).optional(),
});
