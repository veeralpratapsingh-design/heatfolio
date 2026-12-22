import Link from "next/link";
import type { ReactNode } from "react";

/** A centred message with up to two actions, shared by the error pages. */
export function StateCard({ title, text, children }: { title: string; text?: string; children?: ReactNode }) {
  return (
    <div role="alert" className="mx-auto max-w-md space-y-4 py-24 text-center">
      <h1 className="text-2xl font-semibold">{title}</h1>
      {text && <p className="text-[var(--text-muted)]">{text}</p>}
      <div className="flex justify-center gap-2">{children}</div>
    </div>
  );
}

export const buttonClass =
  "rounded-[var(--radius-pill)] border border-[var(--border-strong)] px-4 py-2 text-sm transition-colors duration-150 hover:border-[var(--accent-hf)]";

export function HomeLink() {
  return <Link href="/" className={buttonClass}>Back to the home page</Link>;
}
