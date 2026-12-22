"use client";

import { StartForm } from "./StartForm";

export function FinalCta() {
  return (
    <section className="mx-auto my-20 max-w-4xl rounded-[var(--radius-card)] border border-[var(--accent-hf)]/40 bg-[var(--surface-2)] px-6 py-14 text-center">
      <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">Make your GitHub impossible to ignore</h2>
      <p className="mt-3 text-[var(--text-muted)]">Paste your profile URL and customize your graph in seconds.</p>
      <div className="mt-8 flex justify-center">
        <StartForm id="cta-profile" />
      </div>
    </section>
  );
}
