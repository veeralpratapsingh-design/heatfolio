"use client";

// Layout adapted from the Shadcn Space "hero-01" block (MIT, © 2026 Shadcn Space).
import { motion } from "framer-motion";
import { ArrowUpRight, Menu } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const NAV = [
  ["Home", "/"],
  ["How it works", "/#how-it-works"],
  ["Themes", "/#themes"],
  ["Widgets", "/widgets"],
  ["About", "/about"],
  ["FAQ", "/#faq"],
] as const;

function EditorButton({ className = "", onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="/editor"
      onClick={onClick}
      className={`group relative h-10 w-fit items-center overflow-hidden rounded-full bg-[var(--accent-hf)] pl-4 pr-12 text-sm font-medium text-[var(--accent-hf-text)] transition-all duration-500 hover:pl-12 hover:pr-4 ${className}`}
    >
      Open editor
      <span className="absolute right-1 grid h-8 w-8 place-items-center rounded-full bg-[var(--surface-0)] text-[var(--text)] transition-all duration-500 group-hover:right-[calc(100%-36px)] group-hover:rotate-45">
        <ArrowUpRight size={16} />
      </span>
    </Link>
  );
}

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 font-semibold">
      <span className="grid h-8 w-8 grid-cols-2 gap-0.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface-3)] p-1.5" aria-hidden>
        <span className="rounded-sm bg-[#006D32]" />
        <span className="rounded-sm bg-[#39D353]" />
        <span className="rounded-sm bg-[#26A641]" />
        <span className="rounded-sm bg-[var(--accent-hf)]" />
      </span>
      Heatfolio
    </Link>
  );
}

export function Header({ active }: { active?: string }) {
  const [sticky, setSticky] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY >= 50);
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      className="sticky inset-x-0 top-0 z-40 flex h-20 items-center justify-center px-4"
    >
      <div
        className={`flex w-full max-w-6xl items-center justify-between gap-4 rounded-full border p-2.5 transition-all duration-500 ${
          sticky ? "border-[var(--border-strong)] bg-[var(--surface-0)]/70 shadow-2xl backdrop-blur-lg" : "border-transparent"
        }`}
      >
        <Logo />

        <nav aria-label="Primary" className="hidden rounded-full bg-[var(--surface-2)] p-0.5 lg:flex">
          {NAV.map(([title, href]) => (
            <Link
              key={title}
              href={href}
              aria-current={active === href ? "page" : undefined}
              className="rounded-full border border-transparent px-4 py-2 text-sm font-medium text-[var(--text-muted)] transition hover:border-[var(--border-strong)] hover:bg-[var(--surface-0)] hover:text-[var(--text)] aria-[current=page]:border-[var(--border-strong)] aria-[current=page]:bg-[var(--surface-0)] aria-[current=page]:text-[var(--text)]"
            >
              {title}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <EditorButton className="hidden sm:flex" />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="rounded-full border border-[var(--border-strong)] p-2 lg:hidden">
              <Menu size={20} />
              <span className="sr-only">Menu</span>
            </SheetTrigger>
            <SheetContent side="right" className="p-6">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <nav aria-label="Mobile" className="mt-10 flex flex-col gap-4">
                {NAV.map(([title, href]) => (
                  <Link key={title} href={href} onClick={() => setOpen(false)} className="text-2xl font-semibold tracking-tight">
                    {title}
                  </Link>
                ))}
              </nav>
              <EditorButton className="flex" onClick={() => setOpen(false)} />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
