import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line bg-obsidian/92 backdrop-blur-sm">
      <div className="editorial-container grid grid-cols-1 gap-8 py-12 md:grid-cols-12 md:items-center">
        <div className="md:col-span-4">
          <span className="font-display text-sm font-medium text-ink">
            {PROFILE.name}
          </span>
          <p className="mt-1 font-mono text-[11px] tracking-[0.06em] text-ink-muted">
            {PROFILE.positioning}
          </p>
        </div>

        <nav
          aria-label="Footer section links"
          className="flex flex-wrap gap-x-5 gap-y-2 md:col-span-5 md:justify-center"
        >
          {NAV_ITEMS.filter((item) => item.id !== "hero").map((item) => (
            <Link
              key={item.id}
              href={`/${item.href}`}
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-5 md:col-span-3 md:justify-end">
          {PROFILE.social.map((link) => (
            <a
              key={link.platform}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:text-accent-bright"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ))}
          <Link
            href="/#hero"
            aria-label="Back to top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line-strong text-ink-secondary transition-colors hover:border-line-accent hover:text-accent-bright"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="editorial-container flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            © 2026 {PROFILE.name}
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            Next.js · Three.js · React Three Fiber
          </p>
        </div>
      </div>
    </footer>
  );
}
