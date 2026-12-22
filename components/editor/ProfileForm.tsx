"use client";

import { useState } from "react";
import { parseProfile } from "@/lib/settings";

export function ProfileForm({ onSubmit }: { onSubmit: (username: string) => void }) {
  const [value, setValue] = useState("");
  const [tried, setTried] = useState(false);
  const username = parseProfile(value);
  const invalid = tried && !username;

  return (
    <form
      className="mx-auto w-full max-w-md space-y-3 text-center"
      onSubmit={(e) => {
        e.preventDefault();
        setTried(true);
        if (username) onSubmit(username);
      }}
    >
      <label htmlFor="profile" className="block text-lg font-medium">
        Paste your GitHub URL to begin
      </label>
      <div className="relative">
        <input
          id="profile"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="github.com/username"
          autoComplete="off"
          spellCheck={false}
          aria-invalid={invalid}
          className="w-full rounded-[var(--radius-input)] border border-[var(--border-strong)] bg-[var(--surface-2)] py-3 pl-4 pr-10 font-mono text-sm outline-none focus:border-[var(--accent-hf)]"
        />
        {username && (
          <span aria-label="Valid" className="absolute right-4 top-1/2 -translate-y-1/2 text-[#39D353]">
            ✓
          </span>
        )}
      </div>
      {invalid && (
        <p role="alert" className="text-sm text-[var(--error)]">
          Please enter a valid github.com/username URL.
        </p>
      )}
      <button className="w-full rounded-[var(--radius-pill)] bg-[var(--accent-hf)] px-5 py-3 font-medium text-[var(--accent-hf-text)]">
        Generate my graph
      </button>
    </form>
  );
}
