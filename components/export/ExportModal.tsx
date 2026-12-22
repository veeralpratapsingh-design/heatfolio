"use client";

import { useEffect, useRef, useState } from "react";
import { Chip } from "@/components/editor/ui";
import { downloadPng, downloadSvg } from "@/lib/export";
import type { ContributionData, GraphSettings } from "@/lib/schema";
import { graphPath } from "@/lib/settings";

interface Props {
  data: ContributionData;
  settings: GraphSettings;
  onClose: () => void;
}

/** Rendered only while open, and only in the browser. */
export function ExportModal({ data, settings, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState("");
  const [scale, setScale] = useState(2);
  const [transparent, setTransparent] = useState(settings.bg === "transparent");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  const site = (process.env.NEXT_PUBLIC_SITE_URL || window.location.origin).replace(/\/$/, "");
  const link = site + graphPath(data.username, settings);
  const alt = `${data.username}'s GitHub contributions`;
  const snippets = [
    { name: "Live link", text: link },
    { name: "HTML", text: `<img src="${link.replaceAll("&", "&amp;")}" alt="${alt.replace("'", "&#39;")}" />` },
    { name: "Markdown", text: `![${alt}](${link})` },
  ];
  const share = `https://x.com/intent/post?text=${encodeURIComponent("My GitHub contribution graph")}&url=${encodeURIComponent(link)}`;

  const copy = async (name: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(name);
      setError("");
    } catch {
      setError("Copy failed. Select the text and copy it yourself.");
    }
  };

  const png = async () => {
    setError("");
    try {
      // Turning transparency off restores the theme background.
      const bg = transparent ? "transparent" : settings.bg === "transparent" ? undefined : settings.bg;
      await downloadPng(data, { ...settings, bg }, scale);
    } catch {
      setError("Could not create the PNG. Try a smaller size.");
    }
  };

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      // A click on the dimmed area closes the window.
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-labelledby="export-title"
      className="m-auto max-h-[90vh] w-[min(560px,calc(100vw-32px))] rounded-[var(--radius-card)] border border-[var(--border-strong)] bg-[var(--surface-1)] p-0 text-[var(--text)] backdrop:bg-black/70"
    >
      <div className="space-y-5 p-5">
        <header className="flex items-center justify-between">
          <h2 id="export-title" className="text-lg font-semibold">Export your graph</h2>
          <Chip onClick={() => ref.current?.close()}>Close</Chip>
        </header>

        {/^(localhost|127\.0\.0\.1)$/.test(new URL(site).hostname) && (
          <p className="text-sm text-[var(--warning)]">
            These links work only on your computer until the site is deployed.
          </p>
        )}

        {snippets.map(({ name, text }) => (
          <section key={name} className="space-y-1.5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium">{name}</h3>
              <Chip active={copied === name} onClick={() => copy(name, text)}>
                {copied === name ? "Copied" : "Copy"}
              </Chip>
            </div>
            <pre
              tabIndex={0}
              className="whitespace-pre-wrap break-all rounded-[var(--radius-input)] border border-[var(--border-soft)] bg-[var(--surface-0)] p-3 text-xs"
            >
              <code>{text}</code>
            </pre>
          </section>
        ))}

        <section className="space-y-2">
          <h3 className="text-sm font-medium">Download</h3>
          <div className="flex flex-wrap items-center gap-2">
            <Chip onClick={() => downloadSvg(data, settings)}>Download SVG</Chip>
            <span className="flex-1" />
            {[1, 2, 4].map((n) => (
              <Chip key={n} active={scale === n} onClick={() => setScale(n)}>{n}x</Chip>
            ))}
            <Chip onClick={png}>Download PNG</Chip>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={transparent}
              onChange={(e) => setTransparent(e.target.checked)}
              className="h-4 w-4 accent-[var(--accent-hf)]"
            />
            Transparent PNG background
          </label>
          <p className="text-xs text-[var(--text-muted)]">
            For LinkedIn or an email signature, use the PNG. Live images may not show there.
          </p>
        </section>

        {error && <p role="alert" className="text-sm text-[var(--error)]">{error}</p>}

        <a
          href={share}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-[var(--radius-pill)] border border-[var(--border-strong)] px-4 py-2 text-center text-sm hover:border-[var(--accent-hf)]"
        >
          Share on X
        </a>
      </div>
    </dialog>
  );
}
