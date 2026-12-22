import Link from "next/link";

const MUTED = "text-[var(--text-muted)]";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-strong)] bg-[var(--surface-0)]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6">
        <Link href="/" className="flex items-center gap-2.5 font-semibold">
          <span className="grid h-8 w-8 grid-cols-2 gap-0.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface-3)] p-1.5" aria-hidden>
            <span className="rounded-sm bg-[#006D32]" />
            <span className="rounded-sm bg-[#39D353]" />
            <span className="rounded-sm bg-[#26A641]" />
            <span className="rounded-sm bg-[var(--accent-hf)]" />
          </span>
          Heatfolio
        </Link>
        <nav aria-label="Primary" className={`hidden items-center gap-8 text-sm md:flex ${MUTED}`}>
          <Link href="/#how-it-works" className="hover:text-[var(--text)]">How it works</Link>
          <Link href="/#themes" className="hover:text-[var(--text)]">Themes</Link>
          <Link href="/widgets" className="hover:text-[var(--text)]">Widgets</Link>
          <Link href="/about" className="hover:text-[var(--text)]">About</Link>
          <Link href="/#faq" className="hover:text-[var(--text)]">FAQ</Link>
        </nav>
        <Link href="/editor" className="rounded-[var(--radius-pill)] border border-[var(--border-strong)] px-4 py-2 text-sm transition-colors duration-150 hover:border-[var(--accent-hf)]">
          Open editor
        </Link>
      </div>
    </header>
  );
}
