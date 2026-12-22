"use client";

import { useState } from "react";
import type { ContributionData, GraphSettings } from "@/lib/schema";
import { renderGraph } from "@/lib/svg/graph";
import { Chip } from "./ui";

const ZOOMS = [1, 1.5, 2];

export function Preview({ data, settings }: { data: ContributionData; settings: GraphSettings }) {
  const [light, setLight] = useState(false);
  const [zoom, setZoom] = useState<number | null>(null); // null = fit to width
  const [tip, setTip] = useState<{ x: number; y: number; text: string } | null>(null);
  const svg = renderGraph(data, settings, true);

  const hover = (e: React.PointerEvent) => {
    const { date, count } = (e.target as SVGElement).dataset;
    if (!date) return setTip(null);
    const day = new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", { dateStyle: "medium", timeZone: "UTC" });
    setTip({ x: e.clientX, y: e.clientY, text: `${count} contribution${count === "1" ? "" : "s"} on ${day}` });
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-1.5">
        <Chip active={!light} onClick={() => setLight(false)}>Dark canvas</Chip>
        <Chip active={light} onClick={() => setLight(true)}>Light canvas</Chip>
        <span className="flex-1" />
        <Chip active={zoom === null} onClick={() => setZoom(null)}>Fit</Chip>
        {ZOOMS.map((z) => (
          <Chip key={z} active={zoom === z} onClick={() => setZoom(z)}>
            {z * 100}%
          </Chip>
        ))}
      </div>

      <div
        className={`overflow-auto rounded-[var(--radius-card)] border border-[var(--border-strong)] p-4 sm:p-8 ${
          light ? "bg-white" : "bg-[var(--surface-1)]"
        }`}
        onScroll={() => setTip(null)}
      >
        {/* Safe: the generator only accepts hex colours and escapes text. */}
        <div
          onPointerMove={hover}
          onPointerDown={hover}
          onPointerLeave={(e) => e.pointerType === "mouse" && setTip(null)}
          className={zoom === null ? "flex justify-center [&_svg]:h-auto [&_svg]:max-w-full" : "w-max"}
          style={{ zoom: zoom ?? 1 }}
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      </div>

      {tip && (
        <div
          role="status"
          className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg border border-[var(--border-strong)] bg-[var(--surface-3)] px-2 py-1 text-xs"
          style={{ left: Math.min(Math.max(tip.x, 110), window.innerWidth - 110), top: tip.y - 10 }}
        >
          {tip.text}
        </div>
      )}
    </div>
  );
}
