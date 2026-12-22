import Link from "next/link";

const MUTED = "text-[var(--text-muted)]";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-strong)]">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-8 px-6 py-10 text-sm">
        <div className="space-y-2">
          <p className="font-semibold">Heatfolio</p>
          <p className={MUTED}>Embeddable GitHub contribution graphs for portfolios, resumes and READMEs.</p>
          <p className={MUTED}>Made by Samir Patel</p>
        </div>
        <nav aria-label="Footer" className={`flex gap-12 ${MUTED}`}>
          <ul className="space-y-2">
            <li className="font-medium text-[var(--text)]">Product</li>
            <li><Link href="/editor" className="hover:text-[var(--text)]">Graph editor</Link></li>
            <li><Link href="/#themes" className="hover:text-[var(--text)]">Themes</Link></li>
            <li><Link href="/widgets" className="hover:text-[var(--text)]">Widget gallery</Link></li>
          </ul>
          <ul className="space-y-2">
            <li className="font-medium text-[var(--text)]">Resources</li>
            <li><Link href="/#how-it-works" className="hover:text-[var(--text)]">How it works</Link></li>
            <li><Link href="/#faq" className="hover:text-[var(--text)]">FAQ</Link></li>
            <li><Link href="/about" className="hover:text-[var(--text)]">About and caching</Link></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
