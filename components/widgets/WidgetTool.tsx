"use client";

import Link from "next/link";
import { useState } from "react";
import { parseProfile } from "@/lib/settings";

const WIDTHS = [
  { label: "Full width", px: 720 },
  { label: "Compact", px: 480 },
];

/** The one live widget: the contribution graph, shown as the image an embed would load. */
export function WidgetTool() {
  const [value, setValue] = useState("");
  const [width, setWidth] = useState(720);
  const [border, setBorder] = useState(true);
  const [failed, setFailed] = useState(false);
  const username = parseProfile(value);
  const src = username ? `/api/graph/${username}.svg` : null;

  return (
    <section className="grid gap-6 lg:grid-cols-[1fr_320px]" aria-labelledby="live">
      <div className="space-y-4 rounded-[var(--radius-card)] border border-[var(--accent-hf)]/50 bg-[var(--surface-2)] p-6">
        <div className="flex items-center justify-between gap-4">
          <h2 id="live" className="text-xl font-semibold">Contribution Graph</h2>
          <span className="rounded-[var(--radius-pill)] bg-[#0E4429] px-3 py-1 text-xs text-[#39D353]">Live</span>
        </div>
        <p className="text-sm text-[var(--text-muted)]">A 52-week heatmap with custom themes and SVG or PNG export.</p>

        <div className="overflow-x-auto rounded-xl bg-[var(--surface-0)] p-4">
          <div
            className={`mx-auto grid min-h-28 place-items-center rounded-xl ${border ? "border border-[var(--border-strong)]" : ""}`}
            style={{ maxWidth: width }}
          >
            {src && !failed ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={src}
                src={src}
                alt={`${username}'s GitHub contributions`}
                onError={() => setFailed(true)}
                className="h-auto w-full"
              />
            ) : (
              <p role="status" className="p-6 text-sm text-[var(--text-muted)]">
                {failed ? "Could not load this graph. Check the username and try again." : "Paste your GitHub URL to begin"}
              </p>
            )}
          </div>
        </div>
      </div>

      <aside aria-label="Widget tools" className="space-y-5 rounded-[var(--radius-card)] border border-[var(--border-strong)] bg-[var(--surface-1)] p-6">
        <h2 className="font-semibold">Widget tools</h2>
        <label className="block space-y-1.5 text-sm">
          GitHub username or URL
          <input
            value={value}
            onChange={(e) => { setValue(e.target.value); setFailed(false); }}
            placeholder="github.com/username"
            autoComplete="off"
            spellCheck={false}
            aria-invalid={!!value && !username}
            className="w-full rounded-[var(--radius-input)] border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 py-2.5 font-mono text-sm outline-none focus:border-[var(--accent-hf)]"
          />
        </label>
        {value && !username && (
          <p role="alert" className="text-sm text-[var(--error)]">Please enter a valid github.com/username URL.</p>
        )}
        <fieldset className="space-y-2 text-sm">
          <legend className="mb-1">Card width</legend>
          {WIDTHS.map((w) => (
            <label key={w.px} className="flex items-center gap-2">
              <input type="radio" name="width" checked={width === w.px} onChange={() => setWidth(w.px)} className="accent-[var(--accent-hf)]" />
              {w.label} ({w.px}px)
            </label>
          ))}
        </fieldset>
        <label className="flex items-center justify-between text-sm">
          Include border
          <input type="checkbox" checked={border} onChange={(e) => setBorder(e.target.checked)} className="h-4 w-4 accent-[var(--accent-hf)]" />
        </label>
        <Link
          href={username ? `/editor?user=${username}` : "/editor"}
          className="block rounded-[var(--radius-pill)] bg-[var(--accent-hf)] px-4 py-2.5 text-center text-sm font-medium text-[var(--accent-hf-text)]"
        >
          Customize in the editor
        </Link>
        <p className="text-xs text-[var(--text-muted)]">Width and border only change this preview. Embed codes come from the editor.</p>
      </aside>
    </section>
  );
}
