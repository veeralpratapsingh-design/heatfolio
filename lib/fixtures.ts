import type { ContributionData, Day, Level, Range } from "./schema";

// Fake data for Part 1. The same input always gives the same graph.

export type Profile = "normal" | "low" | "empty";

function random(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function level(count: number): Level {
  if (count === 0) return 0;
  if (count <= 3) return 1;
  if (count <= 6) return 2;
  if (count <= 9) return 3;
  return 4;
}

export function fakeData(
  profile: Profile = "normal",
  range: Range = "1y",
  today = "2026-12-22",
): ContributionData {
  let end = new Date(`${today}T00:00:00Z`);
  const start = new Date(end);

  if (range === "6m") start.setUTCMonth(start.getUTCMonth() - 6);
  else if (range === "1y") start.setUTCFullYear(start.getUTCFullYear() - 1);
  else {
    start.setUTCFullYear(Number(range), 0, 1);
    const lastDay = new Date(Date.UTC(Number(range), 11, 31));
    if (lastDay < end) end = lastDay;
  }

  const next = random(42);
  const weeks: Day[][] = [];
  let total = 0;

  for (const d = new Date(start); d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
    const weekday = d.getUTCDay();
    const weekend = weekday === 0 || weekday === 6;
    const roll = next();
    const amount = next();

    let count = 0;
    if (profile === "normal" && roll > (weekend ? 0.65 : 0.25)) count = 1 + Math.floor(amount * amount * 14);
    if (profile === "low" && roll > 0.95) count = 1 + Math.floor(amount * 3);

    if (weekday === 0 || weeks.length === 0) weeks.push([]);
    weeks[weeks.length - 1].push({ date: d.toISOString().slice(0, 10), count, level: level(count), weekday });
    total += count;
  }

  return { username: "octo-user", total, weeks };
}
