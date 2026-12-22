import type { Metadata } from "next";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";

export const metadata: Metadata = { title: "About · Heatfolio" };

const STACK = ["Next.js", "TypeScript", "Tailwind CSS", "GitHub GraphQL API", "Vercel", "Browser canvas (PNG)"];
const FLOW = [
  ["Visitor", "Portfolio or README"],
  ["Vercel CDN", "Cached SVG, 6 hours"],
  ["Route handler", "Validates the URL settings"],
  ["GitHub GraphQL", "Public contributions"],
] as const;

// Optional: set NEXT_PUBLIC_REPO_URL to show a contribute button.
const REPO = process.env.NEXT_PUBLIC_REPO_URL;

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl space-y-16 px-6 py-12">
        <section className="space-y-4">
          <h1 className="text-balance text-4xl font-bold tracking-tight">Built to make developer work visible everywhere.</h1>
          <p className="text-lg text-[var(--text-muted)]">
            Heatfolio is a lightweight, zero-account tool that turns public GitHub contribution history into customizable
            SVG and PNG graphs. It has no login and no database: every design setting lives in the link.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Tech stack</h2>
          <ul className="flex flex-wrap gap-2">
            {STACK.map((name) => (
              <li key={name} className="rounded-[var(--radius-pill)] border border-[var(--border-strong)] bg-[var(--surface-1)] px-4 py-1.5 text-sm">
                {name}
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-5">
          <h2 className="text-2xl font-semibold">How caching works</h2>
          <p className="text-[var(--text-muted)]">
            Every graph link is cached for 6 hours, so most views are served from the CDN instead of from GitHub. After that
            the old copy is shown for up to 24 more hours while a fresh one is fetched. Each different set of settings is
            cached separately. GitHub README images go through GitHub’s own proxy, so changes there can show up later.
          </p>
          <ol className="grid gap-3 sm:grid-cols-4">
            {FLOW.map(([title, text], i) => (
              <li key={title} className="relative rounded-[var(--radius-card)] border border-[var(--border-strong)] bg-[var(--surface-1)] p-4">
                <span className="text-xs text-[var(--accent-hf)]">Step {i + 1}</span>
                <p className="font-medium">{title}</p>
                <p className="text-sm text-[var(--text-muted)]">{text}</p>
              </li>
            ))}
          </ol>
          <p className="text-sm text-[var(--text-muted)]">
            On a cache miss the route fetches the data, draws the SVG and hands it to the CDN. Heatfolio stores nothing about you.
          </p>
        </section>

        {REPO && (
          <section className="space-y-3 rounded-[var(--radius-card)] border border-[var(--border-strong)] bg-[var(--surface-1)] p-8 text-center">
            <h2 className="text-2xl font-semibold">Want to add a theme or widget?</h2>
            <p className="text-[var(--text-muted)]">Pull requests, bug reports and new widget ideas are welcome.</p>
            <a href={REPO} target="_blank" rel="noopener noreferrer" className="inline-block rounded-[var(--radius-pill)] bg-[var(--accent-hf)] px-5 py-2.5 font-medium text-[var(--accent-hf-text)]">
              Contribute on GitHub
            </a>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
