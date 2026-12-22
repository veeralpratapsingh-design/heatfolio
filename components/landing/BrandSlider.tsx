"use client";

import { motion } from "framer-motion";

const PLACES = ["GitHub README", "Notion", "Portfolio sites", "LinkedIn (PNG)", "Email signature (PNG)"];

export function BrandSlider() {
  return (
    <section className="relative py-6 md:py-10">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.6, ease: "easeInOut" }}
        className="mx-auto flex max-w-6xl flex-col gap-3 px-6"
      >
        <div className="flex items-center justify-center gap-4 py-3 md:py-4">
          <div aria-hidden className="hidden h-0.5 w-40 bg-linear-to-l from-[var(--text-muted)] to-transparent opacity-20 md:block" />
          <p className="text-center text-sm text-[var(--text-muted)]">Works anywhere you can paste an image link</p>
          <div aria-hidden className="hidden h-0.5 w-40 bg-linear-to-r from-[var(--text-muted)] to-transparent opacity-20 md:block" />
        </div>

        {/* The list is repeated so the loop has no gap. Only the first copy is read aloud. */}
        <div className="hf-marquee flex overflow-hidden py-4">
          {[0, 1, 2, 3].map((copy) => (
            <ul key={copy} aria-hidden={copy > 0} className="hf-marquee-track flex shrink-0 items-center gap-16 pr-16">
              {PLACES.map((name) => (
                <li key={name} className="whitespace-nowrap text-xl font-semibold tracking-tight text-[var(--text-muted)]">{name}</li>
              ))}
            </ul>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
