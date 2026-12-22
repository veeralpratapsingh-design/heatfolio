"use client";

import { buttonClass, HomeLink, StateCard } from "@/components/site/StateCard";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main>
      <StateCard title="Something went wrong" text="This page hit a problem. Try again, or go back to the home page.">
        <button onClick={reset} className={buttonClass}>Try again</button>
        <HomeLink />
      </StateCard>
    </main>
  );
}
