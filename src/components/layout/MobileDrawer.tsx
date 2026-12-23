"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/profile";
import { cn } from "@/lib/utils";
import type { SectionId } from "@/types/portfolio";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  activeSection: SectionId;
}

export function MobileDrawer({
  open,
  onClose,
  activeSection,
}: MobileDrawerProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[70] flex flex-col bg-obsidian/96 backdrop-blur-lg md:hidden"
        >
          <div className="editorial-container flex h-18 items-center justify-between border-b border-line">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary">
              Navigation
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-line-strong text-ink transition-colors hover:border-line-accent hover:text-accent-bright"
            >
              <X className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="editorial-container flex flex-1 flex-col justify-center gap-2 py-8"
          >
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <motion.a
                  key={item.id}
                  href={item.href}
                  onClick={onClose}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.28,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    "flex items-baseline justify-between border-b border-line py-4 transition-colors",
                    isActive ? "text-ink" : "text-ink-secondary hover:text-ink"
                  )}
                >
                  <span className="font-display text-3xl font-medium tracking-[-0.03em]">
                    {item.label}
                  </span>
                  <span
                    className={cn(
                      "font-mono text-xs tracking-[0.12em]",
                      isActive ? "text-accent-bright" : "text-ink-muted"
                    )}
                  >
                    {item.index}
                  </span>
                </motion.a>
              );
            })}
          </nav>

          <div className="editorial-container border-t border-line py-6">
            <div className="flex flex-wrap items-center gap-5">
              {PROFILE.social.map((link) => (
                <a
                  key={link.platform}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-ink-secondary transition-colors hover:text-accent-bright"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
