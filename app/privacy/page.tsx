import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Code Graveyard handles public GitHub data, caching, and browser preferences.",
  openGraph: {
    title: "Privacy Policy | Code Graveyard",
    description:
      "How Code Graveyard handles public GitHub data, caching, and browser preferences.",
  },
};

const CONTACT_EMAIL = "sanjanarathnayake692@gmail.com";
const LAST_UPDATED = "5 December 2026";

const POINTS = [
  "We show public GitHub data for the username you enter: profile details and public repositories. We do not use any private repositories.",
  "We have no user accounts and no database of our own.",
  "The site is hosted on Vercel.",
];

export default function PrivacyPolicyPage() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 py-10 pb-20 sm:px-6 sm:py-14">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-moss transition-colors hover:text-moon"
        >
          <span aria-hidden="true">←</span>
          <span>Back to the Graveyard Gates</span>
        </Link>

        <article className="relative overflow-hidden rounded-2xl border border-purple-500/35 bg-surface/90 p-6 shadow-[0_18px_48px_rgba(7,4,18,0.75)] backdrop-blur-md sm:p-10">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-purple-400/70 to-transparent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t border-l border-purple-400/50"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t border-r border-purple-400/50"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-purple-400/50"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r border-b border-purple-400/50"
          />

          <header className="text-center">
            <h1 className="font-logo text-4xl tracking-wide text-moon sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-2 font-heading text-xs tracking-[0.2em] text-stone uppercase">
              Last updated: {LAST_UPDATED}
            </p>
          </header>

          <ul className="mt-8 space-y-4 font-gothic-body text-base leading-relaxed text-foreground/90 sm:text-lg">
            {POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-1.5 shrink-0 text-xs text-purple-300"
                >
                  ✦
                </span>
                <span>{point}</span>
              </li>
            ))}
            <li className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-1.5 shrink-0 text-xs text-purple-300"
              >
                ✦
              </span>
              <span>
                Background music is a free track from{" "}
                <a
                  href="https://pixabay.com/music/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-moss underline decoration-moss/50 underline-offset-4 transition-colors hover:text-moon"
                >
                  pixabay.com
                </a>
                , included in the site.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-1.5 shrink-0 text-xs text-purple-300"
              >
                ✦
              </span>
              <span>
                We do not sell data, run ad trackers or send marketing emails.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-1.5 shrink-0 text-xs text-purple-300"
              >
                ✦
              </span>
              <span>
                Want your username removed or have a question? Email{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-semibold text-moss underline decoration-moss/50 underline-offset-4 transition-colors hover:text-moon"
                >
                  {CONTACT_EMAIL}
                </a>
                .
              </span>
            </li>
          </ul>
        </article>
      </main>
    </div>
  );
}
