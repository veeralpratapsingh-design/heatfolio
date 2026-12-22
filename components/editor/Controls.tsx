"use client";

import { useState } from "react";
import { HexColorInput, HexColorPicker } from "react-colorful";
import { DEFAULT_SETTINGS, type GraphSettings, type Shape } from "@/lib/schema";
import { THEME_LIST, THEMES, type ThemeCategory } from "@/lib/svg/themes";
import { Chip, Slider } from "./ui";

const TABS = ["Theme", "Colours", "Layout", "Options"] as const;
const FILTERS: ("all" | ThemeCategory)[] = ["all", "classic", "dark", "neon", "minimal"];
const LEVEL_NAMES = ["Empty", "Level 1", "Level 2", "Level 3", "Level 4"];
const capital = (s: string) => s[0].toUpperCase() + s.slice(1);

export function Controls({ settings, onChange }: { settings: GraphSettings; onChange: (patch: Partial<GraphSettings>) => void }) {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Theme");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("all");
  const [picking, setPicking] = useState<number | "bg" | null>(null);

  const theme = THEMES[settings.theme];
  const levels = theme.levels.map((c, i) => (settings.colors?.[i] ? `#${settings.colors[i]}` : c));
  const background = settings.bg && settings.bg !== "transparent" ? `#${settings.bg}` : theme.background;
  const year = new Date().getUTCFullYear();

  const setColor = (target: number | "bg", value: string) => {
    const color = value.replace("#", "");
    if (color.length !== 6) return;
    if (target === "bg") return onChange({ bg: color });
    onChange({ colors: levels.map((c, i) => (i === target ? color : c.slice(1))) });
  };

  // On phones one section shows at a time; on desktop they are all stacked.
  const section = (name: (typeof TABS)[number]) => `space-y-3 ${tab === name ? "block" : "hidden"} lg:block`;

  const swatch = (target: number | "bg", name: string, color: string) => (
    <button
      key={name}
      type="button"
      onClick={() => setPicking(picking === target ? null : target)}
      aria-expanded={picking === target}
      className="flex flex-col items-center gap-1 text-[10px] text-[var(--text-muted)]"
    >
      <span
        className={`h-9 w-9 rounded-lg border-2 ${picking === target ? "border-[var(--accent-hf)]" : "border-[var(--border-strong)]"}`}
        style={{ background: color }}
      />
      {name}
    </button>
  );

  return (
    <div className="space-y-6">
      <div role="tablist" className="flex gap-2 lg:hidden">
        {TABS.map((name) => (
          <Chip key={name} active={tab === name} onClick={() => setTab(name)} className="flex-1">
            {name}
          </Chip>
        ))}
      </div>

      <section className={section("Theme")}>
        <h2 className="hidden text-sm font-semibold lg:block">Theme</h2>
        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => (
            <Chip key={f} active={filter === f} onClick={() => setFilter(f)}>
              {capital(f)}
            </Chip>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2">
          {THEME_LIST.filter((t) => filter === "all" || t.category === filter).map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={settings.theme === t.id}
              // A preset replaces any custom colours.
              onClick={() => onChange({ theme: t.id, colors: undefined, bg: settings.bg === "transparent" ? "transparent" : undefined })}
              className={`rounded-[var(--radius-input)] border p-2 text-left text-xs ${
                settings.theme === t.id ? "border-[var(--accent-hf)]" : "border-[var(--border-strong)]"
              }`}
            >
              <span className="mb-1.5 flex gap-1">
                {t.levels.map((c) => (
                  <span key={c} className="h-3 w-3 rounded-sm" style={{ background: c }} />
                ))}
              </span>
              {t.name}
            </button>
          ))}
        </div>
      </section>

      <section className={section("Colours")}>
        <h2 className="hidden text-sm font-semibold lg:block">Colours</h2>
        <div className="flex flex-wrap justify-between gap-2">
          {swatch("bg", "Back", background)}
          {levels.map((c, i) => swatch(i, LEVEL_NAMES[i], c))}
        </div>
        {picking !== null && (
          <div className="space-y-2">
            <HexColorPicker
              color={picking === "bg" ? background : levels[picking]}
              onChange={(v) => setColor(picking, v)}
              style={{ width: "100%" }}
            />
            <HexColorInput
              color={picking === "bg" ? background : levels[picking]}
              onChange={(v) => setColor(picking, v)}
              prefixed
              aria-label="Hex colour"
              className="w-full rounded-[var(--radius-input)] border border-[var(--border-strong)] bg-[var(--surface-2)] px-3 py-2 font-mono text-sm"
            />
          </div>
        )}
        <label className="flex items-center justify-between text-sm">
          Transparent background
          <input
            type="checkbox"
            checked={settings.bg === "transparent"}
            onChange={(e) => onChange({ bg: e.target.checked ? "transparent" : undefined })}
            className="h-4 w-4 accent-[var(--accent-hf)]"
          />
        </label>
      </section>

      <section className={section("Layout")}>
        <h2 className="hidden text-sm font-semibold lg:block">Layout</h2>
        <Slider label="Square size" min={8} max={18} value={settings.size} onChange={(size) => onChange({ size })} />
        <Slider label="Gap" min={2} max={8} value={settings.gap} onChange={(gap) => onChange({ gap })} />
        <Slider label="Corner radius" min={0} max={8} value={settings.radius} onChange={(radius) => onChange({ radius })} />
        <div className="flex gap-1.5">
          {(["square", "rounded", "circle"] as Shape[]).map((shape) => (
            <Chip key={shape} active={settings.shape === shape} onClick={() => onChange({ shape })} className="flex-1">
              {capital(shape)}
            </Chip>
          ))}
        </div>
      </section>

      <section className={section("Options")}>
        <h2 className="hidden text-sm font-semibold lg:block">Date range and labels</h2>
        <div className="flex gap-1.5">
          <Chip active={settings.range === "6m"} onClick={() => onChange({ range: "6m" })} className="flex-1">
            6 months
          </Chip>
          <Chip active={settings.range === DEFAULT_SETTINGS.range} onClick={() => onChange({ range: "1y" })} className="flex-1">
            Last year
          </Chip>
          <select
            aria-label="Calendar year"
            value={/^\d{4}$/.test(settings.range) ? settings.range : ""}
            onChange={(e) => e.target.value && onChange({ range: e.target.value as GraphSettings["range"] })}
            className="flex-1 rounded-[var(--radius-pill)] border border-[var(--border-strong)] bg-[var(--surface-2)] px-2 text-xs"
          >
            <option value="">Year…</option>
            {Array.from({ length: year - 2007 }, (_, i) => year - i).map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
        {(["labels", "legend"] as const).map((key) => (
          <label key={key} className="flex items-center justify-between text-sm">
            {key === "labels" ? "Month and weekday labels" : "Total and legend"}
            <input
              type="checkbox"
              checked={settings[key]}
              onChange={(e) => onChange({ [key]: e.target.checked })}
              className="h-4 w-4 accent-[var(--accent-hf)]"
            />
          </label>
        ))}
      </section>
    </div>
  );
}
