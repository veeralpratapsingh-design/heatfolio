import Link from "next/link";
import { FinalCta } from "@/components/landing/FinalCta";
import { Faq } from "@/components/landing/Faq";
import { Hero } from "@/components/landing/Hero";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { fakeData } from "@/lib/fixtures";
import type { GraphSettings } from "@/lib/schema";
import { renderGraph } from "@/lib/svg/graph";
import { THEME_LIST } from "@/lib/svg/themes";

// Sample graphs are drawn from fake data, with the same function the real ones use.
function Graph({ settings, className = "" }: { settings: Partial<GraphSettings>; className?: string }) {
  const svg = renderGraph(fakeData("normal", settings.range), settings);
  // Safe: the generator only accepts hex colours and escapes text.
  return <div className={`[&_svg]:h-auto [&_svg]:max-w-full ${className}`} dangerouslySetInnerHTML={{ __html: svg }} />;
}

const card = "rounded-[var(--radius-card)] border border-[var(--border-strong)] bg-[var(--surface-1)]";
const section = "mx-auto max-w-7xl px-6 py-16";
const MUTED = "text-[var(--text-muted)]";

const STEPS = [
  ["1", "Paste your GitHub URL", "Drop in any public profile link. No login and no account."],
  ["2", "Customize your design", "Pick a theme, adjust the squares and spacing, or enter your own hex colours."],
  ["3", "Copy link or download", "Get a live image link, an HTML or Markdown tag, or an SVG or PNG file."],
] as const;

const FEATURES = [
  ["Refreshes every 6 hours", "Your live image link fetches fresh contribution counts from GitHub, so your portfolio never goes stale.", "sm:col-span-2"],
  ["Embed anywhere", "HTML, Markdown, SVG and high-resolution PNG exports.", ""],
  ["Zero signup", "No accounts, no passwords and no permissions to grant.", ""],
  ["Fully customizable", "Square size, gap, corner radius, date range, labels and custom hex colours.", ""],
  ["Cached at the edge", "Most views are served from a CDN cache instead of from GitHub.", ""],
] as const;

const COMING = [
  ["Repo count", "Public repositories, stars and forks in a compact pill."],
  ["Top languages", "A clean breakdown of your most-used languages."],
  ["Streak stats", "Current and longest daily commit streaks at a glance."],
] as const;

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />

        <section className="border-y border-[var(--border-soft)] bg-[var(--surface-1)]/60 py-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-6">
            <p className={`text-sm ${MUTED}`}>Works anywhere you can paste an image link</p>
            <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm">
              {["GitHub README", "Notion", "Portfolio sites", "LinkedIn (PNG)", "Email signature (PNG)"].map((name) => (
                <li key={name} className={MUTED}>{name}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className={section}>
          <div className="mx-auto mb-12 max-w-2xl space-y-3 text-center">
            <h2 className="text-balance text-3xl font-bold tracking-tight">Recruiters don’t click links. Make your work visible.</h2>
            <p className={`text-lg ${MUTED}`}>Turn a plain text URL into proof of consistency, right on the page.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <article className={`${card} flex flex-col justify-between gap-6 p-6`}>
              <div className="flex items-center justify-between gap-4">
                <h3 className={`font-medium ${MUTED}`}>Plain text link</h3>
                <span className={`rounded-[var(--radius-pill)] border border-[var(--border-strong)] px-3 py-1 text-xs ${MUTED}`}>0 clicks</span>
              </div>
              <div className="space-y-3 rounded-xl border border-[var(--border-soft)] bg-[var(--surface-0)] p-5">
                <p className="font-medium">Alex Rivera, Senior Frontend Engineer</p>
                <p className={`text-sm ${MUTED}`}>Links: <span className="font-mono underline">github.com/arivera-dev</span></p>
                <div className="space-y-2 pt-1">
                  <div className="h-2.5 w-3/4 rounded-full bg-[var(--surface-3)]" />
                  <div className="h-2.5 w-1/2 rounded-full bg-[var(--surface-3)]" />
                </div>
              </div>
              <p className={`text-sm ${MUTED}`}>Buried in a PDF or a portfolio footer. Almost nobody opens a new tab to check your commit history.</p>
            </article>
            <article className="flex flex-col justify-between gap-6 rounded-[var(--radius-card)] border border-[var(--accent-hf)]/50 bg-[var(--surface-2)] p-6">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-medium">Embedded contribution graph</h3>
                <span className="rounded-[var(--radius-pill)] border border-[var(--accent-hf)] bg-[#2D1F45] px-3 py-1 text-xs text-[#EDDCFF]">Seen instantly</span>
              </div>
              <div className="space-y-3 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-0)] p-5">
                <p className="font-medium">Alex Rivera, Senior Frontend Engineer</p>
                <Graph settings={{ range: "6m", labels: false, legend: false, bg: "transparent", size: 10 }} />
              </div>
              <p className={`text-sm ${MUTED}`}>Visitors see your daily shipping rhythm in a second, with no click.</p>
            </article>
          </div>
        </section>

        <section id="how-it-works" className={`${section} border-t border-[var(--border-soft)]`}>
          <div className="mb-12 max-w-2xl space-y-3">
            <h2 className="text-3xl font-bold tracking-tight">How it works</h2>
            <p className={`text-lg ${MUTED}`}>From GitHub username to embeddable graph in under 30 seconds.</p>
          </div>
          <ol className="grid gap-6 md:grid-cols-3">
            {STEPS.map(([n, title, text]) => (
              <li key={n} className={`${card} space-y-3 p-6`}>
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--accent-hf)] text-sm font-semibold text-[var(--accent-hf-text)]">{n}</span>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className={MUTED}>{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="themes" className={`${section} border-t border-[var(--border-soft)]`}>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl font-bold tracking-tight">Theme showcase</h2>
              <p className={`text-lg ${MUTED}`}>Eight colour scales for dark portfolios, light resumes and READMEs.</p>
            </div>
            <Link href="/editor" className="text-sm text-[var(--accent-hf)] hover:underline">Try all themes in the editor</Link>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {THEME_LIST.map((theme) => (
              <Link
                key={theme.id}
                href={`/editor?theme=${theme.id}`}
                className={`${card} space-y-3 p-4 transition-colors duration-150 hover:border-[var(--accent-hf)]`}
              >
                <Graph settings={{ theme: theme.id, range: "6m", labels: false, legend: false, size: 8, gap: 2, radius: 2 }} />
                <span className="text-sm font-medium">{theme.name}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className={`${section} border-t border-[var(--border-soft)]`}>
          <div className="mb-12 max-w-2xl space-y-3">
            <h2 className="text-3xl font-bold tracking-tight">Built for developers</h2>
            <p className={`text-lg ${MUTED}`}>Zero friction from first paste to final embed.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {FEATURES.map(([title, text, span]) => (
              <article key={title} className={`${card} space-y-2 p-6 ${span}`}>
                <h3 className="font-semibold">{title}</h3>
                <p className={`text-sm ${MUTED}`}>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="widgets" className={`${section} border-t border-[var(--border-soft)]`}>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-3">
              <h2 className="text-3xl font-bold tracking-tight">More widgets on the way</h2>
              <p className={`text-lg ${MUTED}`}>Pair your contribution graph with matching developer stats.</p>
            </div>
            <Link href="/widgets" className="text-sm text-[var(--accent-hf)] hover:underline">Explore the widget gallery</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {COMING.map(([title, text]) => (
              <article key={title} className={`${card} space-y-2 p-6`}>
                <span className="inline-block rounded-[var(--radius-pill)] bg-[var(--surface-3)] px-2.5 py-0.5 text-xs text-[var(--warning)]">Coming soon</span>
                <h3 className="font-semibold">{title}</h3>
                <p className={`text-sm ${MUTED}`}>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className={`${section} max-w-3xl border-t border-[var(--border-soft)]`}>
          <h2 className="mb-8 text-3xl font-bold tracking-tight">Frequently asked questions</h2>
          <Faq />
        </section>

        <FinalCta />
      </main>

      <Footer />
    </>
  );
}
