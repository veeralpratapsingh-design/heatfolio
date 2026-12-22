// Small controls shared by the editor.
import type { ButtonHTMLAttributes } from "react";

export function Chip({ active, className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={`rounded-[var(--radius-pill)] border px-3 py-1.5 text-xs transition-colors duration-150 disabled:opacity-40 ${
        active
          ? "border-[var(--accent-hf)] bg-[var(--accent-hf)] text-[var(--accent-hf-text)]"
          : "border-[var(--border-strong)] hover:border-[var(--accent-hf)]"
      } ${className}`}
      {...props}
    />
  );
}

export function Slider(props: { label: string; value: number; min: number; max: number; onChange: (v: number) => void }) {
  return (
    <label className="block text-sm">
      <span className="flex justify-between">
        {props.label}
        <span className="font-mono text-[var(--text-muted)]">{props.value}px</span>
      </span>
      <input
        type="range"
        min={props.min}
        max={props.max}
        value={props.value}
        onChange={(e) => props.onChange(Number(e.target.value))}
        className="w-full accent-[var(--accent-hf)]"
      />
    </label>
  );
}
