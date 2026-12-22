import { getContributions, GitHubError } from "@/lib/github";
import { querySchema, USERNAME } from "@/lib/schema";
import { renderGraph } from "@/lib/svg/graph";

const CACHE = {
  ok: "public, s-maxage=21600, stale-while-revalidate=86400",
  notFound: "public, s-maxage=600",
  busy: "public, s-maxage=60",
  none: "no-store",
};

const ERRORS = {
  invalid_user: { status: 400, cache: CACHE.notFound, message: "Please enter a valid github.com/username URL." },
  invalid_setting: { status: 400, cache: CACHE.notFound, message: "This graph link has an invalid setting." },
  not_found: { status: 404, cache: CACHE.notFound, message: "We couldn’t find that GitHub user" },
  busy: { status: 503, cache: CACHE.busy, message: "GitHub is busy right now. Try again shortly." },
  config: { status: 500, cache: CACHE.none, message: "The server needs a valid GitHub token." },
};

function svgResponse(svg: string, cache: string) {
  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": cache,
      "X-Content-Type-Options": "nosniff",
    },
  });
}

/** Images always get status 200, so an embed never shows a broken icon. */
function fail(code: keyof typeof ERRORS, json: boolean) {
  const { status, cache, message } = ERRORS[code];
  if (json) {
    return Response.json({ error: code, message }, { status, headers: { "Cache-Control": cache } });
  }
  return svgResponse(
    `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="64" viewBox="0 0 420 64" role="img" aria-label="${message}">` +
      `<title>${message}</title><rect width="420" height="64" rx="10" fill="#0D1117"/>` +
      `<text x="210" y="37" text-anchor="middle" fill="#F4F4F6" font-family="-apple-system,'Segoe UI',Arial,sans-serif" font-size="13">${message}</text></svg>`,
    cache,
  );
}

export async function GET(request: Request, { params }: { params: Promise<{ username: string }> }) {
  const search = new URL(request.url).searchParams;
  const json = search.get("format") === "json";
  const username = (await params).username.replace(/\.svg$/i, "");

  if (!USERNAME.test(username)) return fail("invalid_user", json);

  const keys = [...search.keys()];
  const query = querySchema.safeParse(Object.fromEntries(search));
  if (!query.success || new Set(keys).size !== keys.length) return fail("invalid_setting", json);

  const { format, ...settings } = query.data;

  try {
    const data = await getContributions(username, settings.range ?? "1y");
    if (format === "json") {
      return Response.json(data, { headers: { "Cache-Control": CACHE.ok } });
    }
    return svgResponse(renderGraph(data, settings), CACHE.ok);
  } catch (error) {
    const code = error instanceof GitHubError ? error.code : "busy";
    if (code !== "not_found") console.error("Graph request failed:", error instanceof Error ? error.message : error);
    return fail(code, json);
  }
}
