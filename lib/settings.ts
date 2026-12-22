// Converts between the editor's settings and the URL. Used in the browser.
import { DEFAULT_SETTINGS, querySchema, USERNAME, type GraphSettings } from "./schema";

/** Reads each parameter on its own, so one bad value does not reset the rest. */
export function fromParams(params: URLSearchParams): GraphSettings {
  const settings: Record<string, unknown> = { ...DEFAULT_SETTINGS };
  for (const [key, value] of params) {
    const parsed = querySchema.safeParse({ [key]: value });
    if (parsed.success && key !== "format") Object.assign(settings, parsed.data);
  }
  return settings as unknown as GraphSettings;
}

/** Only values that differ from the defaults are written, to keep links short. */
export function toParams(s: GraphSettings): URLSearchParams {
  const p = new URLSearchParams();
  if (s.theme !== DEFAULT_SETTINGS.theme) p.set("theme", s.theme);
  if (s.bg) p.set("bg", s.bg);
  if (s.colors) p.set("colors", s.colors.join(","));
  for (const key of ["size", "gap", "radius", "shape", "range"] as const) {
    if (s[key] !== DEFAULT_SETTINGS[key]) p.set(key, String(s[key]));
  }
  if (!s.labels) p.set("labels", "0");
  if (!s.legend) p.set("legend", "0");
  return p;
}

export function graphPath(username: string, settings: GraphSettings): string {
  const query = toParams(settings).toString().replaceAll("%2C", ",");
  return `/api/graph/${username}.svg${query ? `?${query}` : ""}`;
}

/** Accepts "name", "@name" or a github.com/name address. Returns null if invalid. */
export function parseProfile(input: string): string | null {
  const name = input
    .trim()
    .replace(/^(https?:\/\/)?(www\.)?github\.com\//i, "")
    .replace(/^@/, "")
    .replace(/\/?([?#].*)?$/, "");
  return USERNAME.test(name) ? name : null;
}
