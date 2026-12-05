import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms of Use for Code Graveyard — a playful viewer for public GitHub repositories.",
  openGraph: {
    title: "Terms of Use | Code Graveyard",
    description:
      "Terms of Use for Code Graveyard — a playful viewer for public GitHub repositories.",
  },
};

const CONTACT_EMAIL = "sanjanarathnayake692@gmail.com";
const LAST_UPDATED = "5 December 2026";

const TERMS_AFTER_SOURCE = [
  '"Dead" simply means a public, non-fork repository has 5 or fewer commits. It is not a judgement of the project or the developer.',
  "Data comes directly from GitHub's public API and may be incomplete or out of date.",
  "Do not use the site to harass others, scrape data or overload the service.",
  "All repositories belong to their respective owners and remain governed by their own licenses.",
  "Code Graveyard is not affiliated with or endorsed by GitHub.",
  "We may update, change or discontinue the service at any time.",
];

export default function TermsOfUsePage() {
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
              Terms of Use
            </h1>
            <p className="mt-2 font-heading text-xs tracking-[0.2em] text-stone uppercase">
              Last updated: {LAST_UPDATED}
            </p>
          </header>

          <ul className="mt-8 space-y-4 font-gothic-body text-base leading-relaxed text-foreground/90 sm:text-lg">
            <li className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-1.5 shrink-0 text-xs text-purple-300"
              >
                ✦
              </span>
              <span>
                Code Graveyard is a free, open-source hobby project, provided
                &quot;as is&quot;.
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
                The source code is available on{" "}
                <a
                  href="https://github.com/sanjanarathnyke/code-graveyard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-moss underline decoration-moss/50 underline-offset-4 transition-colors hover:text-moon"
                >
                  GitHub
                </a>{" "}
                under the MIT License.
              </span>
            </li>
            {TERMS_AFTER_SOURCE.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-1.5 shrink-0 text-xs text-purple-300"
                >
                  ✦
                </span>
                <span>{item}</span>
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
                Contact:{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-semibold text-moss underline decoration-moss/50 underline-offset-4 transition-colors hover:text-moon"
                >
                  {CONTACT_EMAIL}
                </a>
              </span>
            </li>
          </ul>
        </article>
      </main>
    </div>
  );
}
