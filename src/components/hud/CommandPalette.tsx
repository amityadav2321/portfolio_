"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Command, Terminal, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";
import { proceduralAudio } from "@/lib/proceduralAudio";
import { toggleTheme } from "@/lib/themeStore";
import {
  setCommandPaletteOpen,
  subscribeCommandPalette,
  worldState,
} from "@/lib/worldState";

interface CommandEntry {
  id: string;
  label: string;
  hint: string;
  keywords: string;
  action: () => string | void;
}

export function CommandPalette() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [output, setOutput] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeCommandPalette(setOpen);

    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandPaletteOpen(!worldState.commandOpen);
      } else if (event.key === "Escape" && worldState.commandOpen) {
        setCommandPaletteOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      unsubscribe();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const close = () => {
    setCommandPaletteOpen(false);
    setQuery("");
    setOutput(null);
  };

  const entries = useMemo<CommandEntry[]>(() => {
    const navCommands: CommandEntry[] = NAV_ITEMS.map((item) => ({
      id: `nav-${item.id}`,
      label: `Go to ${item.label}`,
      hint: item.index,
      keywords: `${item.label} section scroll ${item.id}`,
      action: () => {
        proceduralAudio.playChime(440, 0.04);
        if (window.location.pathname !== "/") {
          router.push(`/${item.href}`);
        } else {
          document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
        }
        close();
      },
    }));

    const projectCommands: CommandEntry[] = PROJECTS.map((project) => ({
      id: `proj-${project.slug}`,
      label: `Open ${project.title}`,
      hint: "CASE STUDY",
      keywords: `${project.title} ${project.slug} project ${project.stack.join(" ")}`,
      action: () => {
        proceduralAudio.playChime(587.33, 0.045);
        router.push(`/projects/${project.slug}`);
        close();
      },
    }));

    const utilityCommands: CommandEntry[] = [
      {
        id: "nav-repos",
        label: "Go to All Repositories",
        hint: "GITHUB",
        keywords: "repos repositories github code archive source",
        action: () => {
          proceduralAudio.playChime(440, 0.04);
          if (window.location.pathname !== "/") {
            router.push("/#repos");
          } else {
            document.getElementById("repos")?.scrollIntoView({ behavior: "smooth" });
          }
          close();
        },
      },
      {
        id: "whoami",
        label: "whoami",
        hint: "IDENTITY",
        keywords: "whoami bio about amit info",
        action: () =>
          `${PROFILE.name} — ${PROFILE.positioning} | ${PROFILE.role} @ ${PROFILE.company} | Pune, India`,
      },
      {
        id: "hire",
        label: "sudo hire amit",
        hint: "EASTER EGG",
        keywords: "sudo hire amit recruiter job contact",
        action: () =>
          `ACCESS GRANTED. Reach out: ${PROFILE.email ?? "LinkedIn"} · linkedin.com/in/amit-yadav23/`,
      },
      {
        id: "resume",
        label: "Download Resume (PDF)",
        hint: "PDF",
        keywords: "resume cv pdf download",
        action: () => {
          const link = document.createElement("a");
          link.href = "/resume.pdf";
          link.download = "Amit_Yadav_Resume.pdf";
          link.click();
          close();
        },
      },
      {
        id: "email",
        label: "Copy email address",
        hint: "CLIPBOARD",
        keywords: "email mail contact copy",
        action: () => {
          if (PROFILE.email) {
            void navigator.clipboard?.writeText(PROFILE.email);
            return `Copied ${PROFILE.email} to clipboard.`;
          }
          return "No public email configured yet.";
        },
      },
      {
        id: "theme",
        label: "Toggle light / dark theme",
        hint: "THEME",
        keywords: "theme light dark mode appearance color",
        action: () => {
          const next = toggleTheme();
          proceduralAudio.playChime(next === "light" ? 659.25 : 392, 0.04);
          return `Switched to ${next.toUpperCase()} theme.`;
        },
      },
      {
        id: "audio",
        label: "Toggle ambient audio",
        hint: "SOUND",
        keywords: "audio sound mute unmute music ambient",
        action: () => {
          const next = !proceduralAudio.isEnabled();
          proceduralAudio.setEnabled(next);
          worldState.audioEnabled = next;
          return next ? "Ambient synthesizer ENABLED." : "Ambient synthesizer MUTED.";
        },
      },
      {
        id: "github",
        label: "Open GitHub",
        hint: "EXTERNAL",
        keywords: "github code repos open",
        action: () => {
          window.open("https://github.com/amityadav2321", "_blank", "noopener,noreferrer");
          close();
        },
      },
      {
        id: "linkedin",
        label: "Open LinkedIn",
        hint: "EXTERNAL",
        keywords: "linkedin profile connect",
        action: () => {
          window.open(
            "https://www.linkedin.com/in/amit-yadav23/",
            "_blank",
            "noopener,noreferrer"
          );
          close();
        },
      },
      {
        id: "leetcode",
        label: "Open LeetCode",
        hint: "DSA · 280+",
        keywords: "leetcode dsa coding algorithms problems",
        action: () => {
          window.open("https://leetcode.com/u/amit2123_/", "_blank", "noopener,noreferrer");
          close();
        },
      },
      {
        id: "code360",
        label: "Open Naukri Code360",
        hint: "DSA",
        keywords: "code360 naukri coding ninjas dsa",
        action: () => {
          window.open(
            "https://www.naukri.com/code360/profile/cbcdbe26-87aa-4aaa-91db-3a30be976e04",
            "_blank",
            "noopener,noreferrer"
          );
          close();
        },
      },
    ];

    return [...navCommands, ...projectCommands, ...utilityCommands];
  }, [router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [entries, query]);

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-[140] flex items-start justify-center px-4 pt-[14vh]"
          role="dialog"
          aria-modal="true"
          aria-label="AMIT.EXE Command Palette"
        >
          <motion.button
            type="button"
            aria-label="Close command palette"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={close}
            className="absolute inset-0 bg-obsidian/75 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden border border-line-strong bg-graphite/96 shadow-2xl"
          >
            {/* Header bar */}
            <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
              <Terminal className="h-4 w-4 shrink-0 text-accent-bright" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setOutput(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && filtered.length > 0) {
                    const result = filtered[0].action();
                    if (typeof result === "string") setOutput(result);
                  }
                }}
                placeholder="Jump to a section, project, or action..."
                className="w-full bg-transparent font-mono text-sm text-ink placeholder:text-ink-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="rounded-[2px] p-1 text-ink-muted transition-colors hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {output ? (
              <div className="border-b border-line bg-obsidian/90 px-4 py-3 font-mono text-xs text-accent-bright">
                &gt; {output}
              </div>
            ) : null}

            {/* Results */}
            <ul data-lenis-prevent className="max-h-72 divide-y divide-line overflow-y-auto overscroll-contain">
              {filtered.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => {
                      const result = item.action();
                      if (typeof result === "string") setOutput(result);
                    }}
                    className="group flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-accent/10"
                  >
                    <span className="flex items-center gap-2.5 text-sm text-ink">
                      <ArrowRight
                        className="h-3.5 w-3.5 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent-bright"
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      {item.hint}
                    </span>
                  </button>
                </li>
              ))}
              {filtered.length === 0 ? (
                <li className="px-4 py-6 text-center font-mono text-xs text-ink-muted">
                  No matching commands for &quot;{query}&quot;.
                </li>
              ) : null}
            </ul>

            <div className="flex items-center justify-between border-t border-line bg-obsidian/80 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <Command className="h-3 w-3 text-accent-bright" aria-hidden="true" />
                AMIT.EXE
              </span>
              <span>ESC to close · Enter to run</span>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
