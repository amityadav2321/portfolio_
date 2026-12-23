"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/profile";
import { useSectionSpy } from "@/hooks/useSectionSpy";
import { cn } from "@/lib/utils";
import { MobileDrawer } from "@/components/layout/MobileDrawer";

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);
const HEADER_LINKS = NAV_ITEMS.filter((item) => item.id !== "hero");

export function Header() {
  const activeSection = useSectionSpy(SECTION_IDS);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const github = PROFILE.social.find((s) => s.platform === "github");

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          scrolled
            ? "border-b border-line bg-obsidian/82 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="editorial-container flex h-18 items-center justify-between gap-6">
          {/* Identity Mark */}
          <Link
            href="/#hero"
            className="group inline-flex items-center gap-3 text-ink focus-visible:outline-none"
            aria-label={`${PROFILE.name} — Back to top`}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-[2px] border border-line-strong bg-graphite font-mono text-[11px] font-medium tracking-[0.08em] text-ink transition-colors group-hover:border-line-accent group-hover:text-accent-bright">
              {PROFILE.shortName}
            </span>
            <span className="hidden font-display text-sm font-medium tracking-[-0.01em] sm:inline">
              {PROFILE.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {HEADER_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={`/${item.href}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative px-3.5 py-2 text-xs font-medium tracking-[0.03em] transition-colors",
                    isActive
                      ? "text-ink"
                      : "text-ink-secondary hover:text-ink"
                  )}
                >
                  {item.label}
                  {isActive ? (
                    <span
                      className="absolute inset-x-3.5 bottom-0.5 h-px bg-accent"
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions + Mobile Menu Button */}
          <div className="flex items-center gap-3">
            {github ? (
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1.5 rounded-full border border-line-strong px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] text-ink transition-colors hover:border-line-accent hover:bg-accent/10 md:inline-flex"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-accent-bright" aria-hidden="true" />
              </a>
            ) : null}

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-line-strong bg-graphite/80 text-ink transition-colors hover:border-line-accent hover:text-accent-bright md:hidden"
            >
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeSection={activeSection}
      />
    </>
  );
}
