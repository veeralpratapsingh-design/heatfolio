"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Toast } from "@/components/ui/toast";
import { ExportModal } from "@/components/export/ExportModal";
import { downloadSvg } from "@/lib/export";
import { DEFAULT_SETTINGS, type ContributionData, type GraphSettings } from "@/lib/schema";
import { fromParams, graphPath, parseProfile, toParams } from "@/lib/settings";
import { Controls } from "./Controls";
import { Preview } from "./Preview";
import { ProfileForm } from "./ProfileForm";
import { Chip } from "./ui";

type Result = { data: ContributionData } | { error: string };

export function Editor() {
  // The URL is read once; after that the editor writes its state back to it.
  const initial = useSearchParams();
  const [username, setUsername] = useState(() => parseProfile(initial.get("user") ?? ""));
  const [settings, setSettings] = useState<GraphSettings>(() => {
    const params = new URLSearchParams(initial);
    params.delete("user");
    return fromParams(params);
  });
  const [results, setResults] = useState<Record<string, Result>>({});
  const [notice, setNotice] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const flash = (message: string) => {
    clearTimeout(timer.current);
    setNotice(message);
    timer.current = setTimeout(() => setNotice(""), 2500);
  };
  const [exporting, setExporting] = useState(false);

  // Data is fetched once per username and range; other changes redraw locally.
  const key = username ? `${username}|${settings.range}` : "";
  const result = key ? results[key] : undefined;
  const data = result && "data" in result ? result.data : null;
  const error = result && "error" in result ? result.error : null;

  useEffect(() => {
    if (!key || result) return;
    const [name, range] = key.split("|");
    const save = (value: Result) => setResults((all) => ({ ...all, [key]: value }));
    fetch(`/api/graph/${name}.svg?format=json${range === "1y" ? "" : `&range=${range}`}`)
      .then(async (res) => {
        const body = await res.json();
        save(res.ok ? { data: body } : { error: body.message });
      })
      .catch(() => save({ error: "Could not reach the server. Try again." }));
  }, [key, result]);

  // Delayed slightly, because browsers limit how often the URL can change.
  useEffect(() => {
    const timer = setTimeout(() => {
      const params = toParams(settings);
      if (username) params.set("user", username);
      const query = params.toString().replaceAll("%2C", ",");
      window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
    }, 200);
    return () => clearTimeout(timer);
  }, [username, settings]);

  const change = (patch: Partial<GraphSettings>) => {
    setSettings((s) => ({ ...s, ...patch }));
  };

  const copyLink = async () => {
    const site = (process.env.NEXT_PUBLIC_SITE_URL || window.location.origin).replace(/\/$/, "");
    try {
      await navigator.clipboard.writeText(site + graphPath(username!, settings));
      flash("Link copied");
    } catch {
      flash("Copy failed. Use the link shown below the buttons.");
    }
  };

  return (
    <div className="min-h-screen lg:grid lg:h-screen lg:grid-cols-[1fr_360px]">
      {/* Bottom padding keeps content clear of the mobile panel. */}
      <main className="min-w-0 space-y-4 p-4 pb-[52vh] lg:overflow-y-auto lg:p-8">
        <header className="flex items-center justify-between">
          <Link href="/" className="font-semibold">Heatfolio</Link>
          {username && <span className="truncate font-mono text-sm text-[var(--text-muted)]">github.com/{username}</span>}
        </header>

        {!username && (
          <div className="py-10">
            <ProfileForm onSubmit={setUsername} />
          </div>
        )}

        {username && !result && (
          <p role="status" className="animate-pulse py-16 text-center text-[var(--text-muted)]">
            Fetching your contributions...
          </p>
        )}

        {error && (
          <div role="alert" className="space-y-3 py-16 text-center">
            <p className="text-[var(--error)]">{error}</p>
            <div className="flex justify-center gap-2">
              <Chip onClick={() => setResults((all) => Object.fromEntries(Object.entries(all).filter(([k]) => k !== key)))}>
                Try again
              </Chip>
              <Chip onClick={() => setUsername(null)}>Use another username</Chip>
            </div>
          </div>
        )}

        {data && <Preview data={data} settings={settings} />}

        {data && data.total < 50 && (
          <p className="text-sm text-[var(--warning)]">
            A quiet graph so far. Every commit adds a square, and a longer date range may show more.
          </p>
        )}

        {username && (
          <div className="flex flex-wrap items-center gap-2">
            <Chip active disabled={!data} onClick={() => setExporting(true)}>Export</Chip>
            <Chip disabled={!data} onClick={copyLink}>Copy link</Chip>
            <Chip disabled={!data} onClick={() => { downloadSvg(data!, settings); flash("SVG downloaded"); }}>Download SVG</Chip>
            <Chip onClick={() => change({ ...DEFAULT_SETTINGS, bg: undefined, colors: undefined })}>Reset</Chip>
            <Chip onClick={() => setUsername(null)}>Create another</Chip>
          </div>
        )}
        {data && (
          <p className="break-all font-mono text-xs text-[var(--text-muted)]">{graphPath(username!, settings)}</p>
        )}
      </main>

      <Toast message={notice} />

      {exporting && data && <ExportModal data={data} settings={settings} onClose={() => setExporting(false)} />}

      <aside
        aria-label="Graph settings"
        className="fixed inset-x-0 bottom-0 h-[48vh] overflow-y-auto rounded-t-[var(--radius-card)] border-t border-[var(--border-strong)] bg-[var(--surface-1)] p-4 lg:static lg:h-auto lg:rounded-none lg:border-l lg:border-t-0 lg:p-6"
      >
        <Controls settings={settings} onChange={change} />
      </aside>
    </div>
  );
}
