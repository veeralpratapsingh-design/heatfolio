"use client";

// Layout adapted from the Shadcn Space "hero-01" block (MIT, © 2026 Shadcn Space).
import { motion } from "framer-motion";
import { Instrument_Serif } from "next/font/google";
import { StartForm } from "./StartForm";

const instrumentSerif = Instrument_Serif({ subsets: ["latin"], weight: ["400"], style: ["italic"] });

const LEVELS = ["#0E4429", "#006D32", "#26A641", "#39D353"];

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease: "easeInOut" as const },
});

export function Hero() {
  return (
    <section className="relative isolate overflow-x-clip pb-6 pt-10 md:pb-10 md:pt-20">
      {/* Soft gradient glow behind the headline */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-24 -z-10 h-full rounded-full bg-linear-to-r from-slate-800 via-black to-stone-700 blur-3xl" />

      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-6 text-center">
        <div className="flex flex-col items-center gap-4 sm:gap-6">
          <motion.h1 {...rise(0)} className="text-balance text-5xl font-medium leading-[1.1] md:text-7xl lg:text-8xl lg:leading-[1.05]">
            Show your GitHub activity{" "}
            <span className={`${instrumentSerif.className} tracking-tight`}>without a click</span>
          </motion.h1>
          <motion.p {...rise(0.1)} className="max-w-2xl text-base text-[var(--text-muted)]">
            Turn a public GitHub profile into a live contribution graph for your portfolio, README or resume.
          </motion.p>
        </div>

        <motion.div {...rise(0.2)} className="flex w-full flex-col items-center justify-center gap-6">
          <StartForm id="hero-profile" variant="pill" />
          <div className="flex items-center gap-4 sm:gap-7">
            <ul aria-hidden className="flex items-center">
              {LEVELS.map((color) => (
                <li key={color} className="-mr-2 h-10 w-10 rounded-full border-2 border-white" style={{ background: color }} />
              ))}
            </ul>
            <div className="flex flex-col items-start gap-1 text-left">
              <p className="text-sm font-medium">Free, no login</p>
              <p className="text-xs text-[var(--text-muted)] sm:text-sm">Refreshes every 6 hours</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
