// Server only: this file reads GITHUB_TOKEN. Never import it from a browser component.
import type { ContributionData, Day, Level, Range } from "./schema";

export type GitHubErrorCode = "not_found" | "busy" | "config";

export class GitHubError extends Error {
  constructor(readonly code: GitHubErrorCode, detail: string) {
    super(detail);
  }
}

// Variables keep user input out of the query text.
const QUERY = `
query ($login: String!, $from: DateTime, $to: DateTime) {
  user(login: $login) {
    login
    contributionsCollection(from: $from, to: $to) {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel weekday } }
      }
    }
  }
}`;

const LEVELS: Record<string, Level> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

interface ApiResponse {
  data?: {
    user: null | {
      login: string;
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number;
          weeks: {
            contributionDays: {
              date: string;
              contributionCount: number;
              contributionLevel: string;
              weekday: number;
            }[];
          }[];
        };
      };
    };
  };
  errors?: { type?: string; message: string }[];
}

/** "1y" sends no dates, so GitHub returns the same period as the profile page. */
function period(range: Range): { from: string | null; to: string | null } {
  if (range === "1y") return { from: null, to: null };
  if (range === "6m") {
    const now = new Date();
    const from = new Date(now);
    from.setUTCMonth(from.getUTCMonth() - 6);
    from.setUTCHours(0, 0, 0, 0);
    return { from: from.toISOString(), to: now.toISOString() };
  }
  return { from: `${range}-01-01T00:00:00Z`, to: `${range}-12-31T23:59:59Z` };
}

export async function getContributions(username: string, range: Range): Promise<ContributionData> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new GitHubError("config", "GITHUB_TOKEN is not set");

  let response: Response;
  let body: ApiResponse;
  try {
    response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ query: QUERY, variables: { login: username, ...period(range) } }),
      cache: "no-store", // the CDN caches the finished graph instead
      signal: AbortSignal.timeout(8000),
    });
    if (response.status === 401) throw new GitHubError("config", "GitHub rejected GITHUB_TOKEN");
    if (!response.ok) throw new GitHubError("busy", `GitHub returned ${response.status}`);
    body = (await response.json()) as ApiResponse;
  } catch (error) {
    if (error instanceof GitHubError) throw error;
    throw new GitHubError("busy", "GitHub could not be reached");
  }

  if (body.errors?.some((e) => e.type === "NOT_FOUND")) {
    throw new GitHubError("not_found", "No such user");
  }
  const user = body.data?.user;
  if (body.errors || !user) {
    throw new GitHubError("busy", body.errors?.[0]?.message ?? "Empty response from GitHub");
  }

  const calendar = user.contributionsCollection.contributionCalendar;
  const today = new Date().toISOString().slice(0, 10);
  const weeks: Day[][] = calendar.weeks
    .map((week) =>
      week.contributionDays
        // A calendar year can include days that have not happened yet.
        .filter((d) => d.date <= today)
        .map((d) => ({
          date: d.date,
          count: d.contributionCount,
          level: LEVELS[d.contributionLevel] ?? 0,
          weekday: d.weekday,
        })),
    )
    .filter((week) => week.length > 0);

  return { username: user.login, total: calendar.totalContributions, weeks };
}
