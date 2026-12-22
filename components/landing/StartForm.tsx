"use client";

import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { parseProfile } from "@/lib/settings";

export type CatState = "idle" | "thinking" | "error";

interface Props {
  /** Reports what the user is doing, so the hero cat can react. */
  onState?: (state: CatState) => void;
  id: string;
  /** "pill" is the single rounded bar used in the hero. */
  variant?: "stacked" | "pill";
}

/** Checks the profile exists before opening the editor, so errors show here. */
export function StartForm({ onState, id, variant = "stacked" }: Props) {
  const router = useRouter();
  const [value, setValue] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const username = parseProfile(value);

  const fail = (text: string) => {
    setMessage(text);
    setBusy(false);
    onState?.("error");
    setTimeout(() => onState?.("idle"), 2500);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    if (!username) return fail("Please enter a valid github.com/username URL.");

    setMessage("");
    setBusy(true);
    onState?.("thinking");
    try {
      const res = await fetch(`/api/graph/${username}.svg?format=json`);
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        return fail(body?.message ?? "GitHub is busy right now. Try again shortly.");
      }
      router.push(`/editor?user=${username}`);
    } catch {
      fail("Could not reach the server. Try again.");
    }
  };

  if (variant === "pill") {
    return (
      <form onSubmit={submit} className="w-full max-w-xl space-y-2" noValidate>
        <label htmlFor={id} className="sr-only">GitHub profile URL or username</label>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-2 sm:rounded-full sm:border sm:border-[var(--border-strong)] sm:bg-[var(--surface-2)] sm:p-1 sm:focus-within:border-[var(--accent-hf)]">
          <input
            id={id}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="github.com/username"
            autoComplete="off"
            spellCheck={false}
            aria-invalid={!!message}
            className="h-12 w-full min-w-0 rounded-full border border-[var(--border-strong)] bg-[var(--surface-2)] px-5 font-mono text-sm outline-none focus:border-[var(--accent-hf)] sm:flex-1 sm:border-0 sm:bg-transparent"
          />
          <button
            disabled={busy}
            className="group relative h-12 w-full shrink-0 overflow-hidden rounded-full bg-[var(--accent-hf)] px-14 text-sm font-medium text-[var(--accent-hf-text)] transition-all duration-500 disabled:opacity-70 sm:w-auto sm:pl-6 sm:pr-14 sm:hover:pl-14 sm:hover:pr-6"
          >
            {busy ? "Fetching..." : "Generate my graph"}
            <span className="absolute right-1 top-1 grid h-10 w-10 place-items-center rounded-full bg-[var(--surface-0)] text-[var(--text)] transition-all duration-500 sm:group-hover:right-[calc(100%-44px)] sm:group-hover:rotate-45">
              <ArrowUpRight size={16} />
            </span>
          </button>
        </div>
        <p role="alert" className="min-h-5 text-sm text-[var(--error)]">{message}</p>
      </form>
    );
  }

  return (
    <form onSubmit={submit} className="w-full max-w-md space-y-3" noValidate>
      <label htmlFor={id} className="sr-only">GitHub profile URL or username</label>
      <div className="relative">
        <input
          id={id}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="github.com/username"
          autoComplete="off"
          spellCheck={false}
          aria-invalid={!!message}
          className="w-full rounded-[var(--radius-input)] border border-[var(--border-strong)] bg-[var(--surface-2)] py-3 pl-4 pr-10 font-mono text-sm outline-none transition-colors duration-150 focus:border-[var(--accent-hf)]"
        />
        {username && (
          <span aria-label="Valid" className="absolute right-4 top-1/2 -translate-y-1/2 text-[#39D353]">✓</span>
        )}
      </div>
      <button
        disabled={busy}
        className="w-full rounded-[var(--radius-pill)] bg-[var(--accent-hf)] px-5 py-3 font-medium text-[var(--accent-hf-text)] transition-opacity duration-150 disabled:opacity-70"
      >
        {busy ? "Fetching your contributions..." : "Generate my graph"}
      </button>
      <p role="alert" className="min-h-5 text-sm text-[var(--error)]">{message}</p>
    </form>
  );
}
