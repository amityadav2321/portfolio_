import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";

export default function NotFound() {
  return (
    <section className="relative flex min-h-svh flex-col items-center justify-center bg-obsidian bg-core-atmosphere px-6 pt-20 pb-20 text-center">
      <div
        className="pointer-events-none fixed inset-0 bg-architectural-grid opacity-30"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-lg">
        <Eyebrow index="404" label="Route Not Found" className="justify-center" />
        <h1 className="font-display-tight mt-6 text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-[1.0] text-ink">
          Off the grid.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-secondary">
          The page you requested does not exist or may have moved.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-obsidian transition-colors hover:bg-accent-bright"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
