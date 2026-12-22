"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { StartForm, type CatState } from "./StartForm";

// Loaded after the headline and the input, and only in the browser.
const ParticleAgent = dynamic(() => import("@/components/ui/particle-agent").then((m) => m.ParticleAgent), {
  ssr: false,
  loading: () => null,
});

export function Hero() {
  const [state, setState] = useState<CatState>("idle");

  return (
    <section className="mx-auto grid max-w-7xl items-center gap-8 px-6 pb-12 pt-10 lg:grid-cols-2 lg:pt-16">
      <div className="space-y-6">
        <p className="inline-block rounded-[var(--radius-pill)] border border-[var(--border-strong)] px-3 py-1 text-xs text-[var(--text-muted)]">
          Free, no login
        </p>
        <h1 className="text-balance text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
          Show your GitHub activity without a click.
        </h1>
        <p className="max-w-lg text-lg text-[var(--text-muted)]">
          Turn a public GitHub profile into a live contribution graph for your portfolio, README or resume.
        </p>
        <StartForm id="hero-profile" onState={setState} />
      </div>

      <ParticleAgent
        state={state}
        className="relative h-[340px] w-full sm:h-[440px] lg:h-[560px]"
      />
    </section>
  );
}
