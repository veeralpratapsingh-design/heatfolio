import type { Metadata } from "next";
import { WidgetTool } from "@/components/widgets/WidgetTool";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";

export const metadata: Metadata = { title: "Widgets · Heatfolio" };

const card = "rounded-[var(--radius-card)] border border-[var(--border-strong)] bg-[var(--surface-1)]";
const COMING = [
  ["Repo count", "Public repositories, stars and forks in a compact pill."],
  ["Top languages", "A clean breakdown of your most-used languages."],
  ["Streak stats", "Current and longest daily commit streaks at a glance."],
] as const;

export default function WidgetsPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl space-y-12 px-6 py-12">
        <div className="max-w-2xl space-y-3">
          <h1 className="text-4xl font-bold tracking-tight">Widgets</h1>
          <p className="text-lg text-[var(--text-muted)]">
            The contribution graph is live today. More developer stats are on the way.
          </p>
        </div>

        <WidgetTool />

        <section aria-labelledby="coming" className="space-y-4">
          <h2 id="coming" className="text-xl font-semibold">Coming soon</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {COMING.map(([title, text]) => (
              <article key={title} className={`${card} space-y-2 p-6 opacity-80`}>
                <span className="inline-block rounded-[var(--radius-pill)] bg-[var(--surface-3)] px-2.5 py-0.5 text-xs text-[var(--warning)]">
                  Coming soon
                </span>
                <h3 className="font-semibold">{title}</h3>
                <p className="text-sm text-[var(--text-muted)]">{text}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
