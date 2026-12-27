"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, Terminal } from "lucide-react";
import { AudioToggle } from "@/components/hud/AudioToggle";
import { ThemeToggle } from "@/components/hud/ThemeToggle";
import { MobileDrawer } from "@/components/layout/MobileDrawer";
import { NAV_ITEMS, PROFILE } from "@/data/profile";
import { useSectionSpy } from "@/hooks/useSectionSpy";
import { cn } from "@/lib/utils";
import { setCommandPaletteOpen } from "@/lib/worldState";

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);
const HEADER_LINKS = NAV_ITEMS.filter((item) => item.id !== "hero");

export function Header() {
  const activeSection = useSectionSpy(SECTION_IDS);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const github = PROFILE.social.find((s) => s.platform === "github");

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-line bg-obsidian/70 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-obsidian/70 to-transparent"
        )}
      >
        <div className="editorial-container flex h-18 items-center justify-between gap-4">
          {/* AMIT.EXE Identity Mark */}
          <Link
            href="/#hero"
            className="group inline-flex items-center gap-3 text-ink focus-visible:outline-none"
            aria-label={`${PROFILE.name} — Back to Atrium`}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-[2px] border border-line-strong bg-obsidian/70 font-mono text-[11px] font-medium tracking-[0.08em] text-ink backdrop-blur-sm transition-colors group-hover:border-line-accent group-hover:text-accent-bright">
              {PROFILE.shortName}
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-ink/90 sm:inline">
              AMIT.EXE
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {HEADER_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={`/${item.href}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors",
                    isActive
                      ? "text-ink"
                      : "text-ink-secondary hover:text-ink"
                  )}
                >
                  {item.label}
                  {isActive ? (
                    <span
                      className="absolute inset-x-3.5 bottom-1 h-px bg-accent"
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Utility HUD: Audio + Command Palette + GitHub + Mobile Menu */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              aria-label="Quick navigation"
              className="hidden h-8 items-center gap-2 rounded-full border border-line-strong bg-obsidian/55 px-3 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-secondary backdrop-blur-sm transition-colors hover:border-line-accent hover:text-ink sm:inline-flex"
            >
              <Terminal className="h-3 w-3 text-accent-bright" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5">
                <span>Jump</span>
                <span aria-hidden="true">·</span>
                <span className="tracking-[0.06em]">⌘K</span>
              </span>
            </button>

            <ThemeToggle />
            <AudioToggle />

            {github ? (
              <a
                href={github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden h-8 items-center gap-1.5 rounded-full border border-line-strong bg-obsidian/55 px-3.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink backdrop-blur-sm transition-colors hover:border-line-accent hover:bg-accent/15 lg:inline-flex"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3 text-accent-bright" aria-hidden="true" />
              </a>
            ) : null}

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label="Open navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-line-strong bg-obsidian/70 text-ink transition-colors hover:border-line-accent hover:text-accent-bright lg:hidden"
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
