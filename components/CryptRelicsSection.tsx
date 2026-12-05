"use client";

import { motion } from "motion/react";
import { buildCryptChronicle } from "@/lib/crypt-chronicle";
import type { GitHubRepo, GitHubRepoInsights } from "@/lib/github";

interface CryptRelicsSectionProps {
  repo: GitHubRepo;
  insights: GitHubRepoInsights;
}

function formatRepoSizeKb(kb?: number): string {
  if (kb === undefined || kb === null) return "Unknown";
  if (kb < 1024) return `${kb} KB`;
  return `${(kb / 1024).toFixed(1).replace(/\.0$/, "")} MB`;
}

function formatShortDate(iso: string | null): string {
  if (!iso) return "Unknown date";
  const ms = Date.parse(iso);
  if (!Number.isFinite(ms)) return "Unknown date";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(ms));
}

export function CryptRelicsSection({
  repo,
  insights,
}: CryptRelicsSectionProps) {
  const chronicle = buildCryptChronicle(repo, insights);

  return (
    <motion.section
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.14 }}
      aria-label="Inside the Tomb — Project Chronicle"
      className="relative overflow-hidden rounded-2xl border border-purple-500/40 bg-[#150f2c]/95 p-6 shadow-[0_22px_55px_rgba(7,4,18,0.82),0_0_48px_rgba(168,85,247,0.2)] backdrop-blur-md sm:p-8"
    >
      {/* Arcane violet ember aura + smoky inner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 45% at 50% 0%, rgba(168, 85, 247, 0.22) 0%, rgba(46, 26, 94, 0.2) 55%, transparent 80%)",
        }}
      />

      {/* Arcane violet top edge line */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-purple-400/75 to-transparent"
      />

      {/* Subtle corner occult brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t border-l border-purple-400/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t border-r border-purple-400/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-purple-400/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r border-b border-purple-400/60"
      />

      <div className="relative z-10 space-y-7">
        {/* Demonic / arcane header crest */}
        <header className="flex flex-col items-center text-center">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-purple-500/70 sm:w-16" />
            {/* Horned skull occult sigil SVG */}
            <svg
              aria-hidden="true"
              viewBox="0 0 64 56"
              fill="none"
              className="h-11 w-12 text-purple-300 drop-shadow-[0_0_14px_rgba(192,132,252,0.55)]"
            >
              <path
                d="M18 22 C8 16 4 8 8 3 C10 10 15 14 23 15"
                stroke="#c084fc"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M46 22 C56 16 60 8 56 3 C54 10 49 14 41 15"
                stroke="#c084fc"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M32 10 C20 10 14 19 14 29 C14 35 17 40 21 43 L22 50 H42 L43 43 C47 40 50 35 50 29 C50 19 44 10 32 10 Z"
                fill="#1b1436"
                stroke="#fff1b8"
                strokeOpacity="0.72"
                strokeWidth="1.7"
              />
              <ellipse cx="25" cy="29" rx="4.2" ry="5" fill="#0b0718" />
              <ellipse cx="39" cy="29" rx="4.2" ry="5" fill="#0b0718" />
              <circle cx="25" cy="29" r="1.8" fill="#d8b4fe" />
              <circle cx="39" cy="29" r="1.8" fill="#d8b4fe" />
              <path d="M32 34 L29.5 39 H34.5 Z" fill="#0b0718" />
              <path
                d="M26 45 V50 M30 45 V50 M34 45 V50 M38 45 V50"
                stroke="#0b0718"
                strokeWidth="1.6"
              />
            </svg>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-purple-500/70 sm:w-16" />
          </div>

          <h2 className="mt-2 font-logo text-3xl tracking-wider text-moon drop-shadow-[0_2px_18px_rgba(192,132,252,0.42)] sm:text-4xl">
            Unearthed from the Crypt
          </h2>

          {/* Compact crypt summary runes */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] tracking-wider uppercase">
            <span className="rounded-full border border-purple-500/50 bg-purple-950/45 px-3 py-1 text-purple-200">
              Branch: {repo.default_branch}
            </span>
            <span className="rounded-full border border-stone-dark bg-background/70 px-3 py-1 text-stone">
              Crypt Weight: {formatRepoSizeKb(repo.size)}
            </span>
            <span className="rounded-full border border-stone-dark bg-background/70 px-3 py-1 text-moon/90">
              {insights.files.length}{" "}
              {insights.files.length === 1 ? "Relic" : "Relics"} Sealed
            </span>
          </div>
        </header>

        {/* 1. Narrative Chronicle Statement: What the project is about & what files it uses */}
        <div className="relative overflow-hidden rounded-xl border border-purple-500/35 bg-background/65 p-5 sm:p-6">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-4 left-0 w-[3px] rounded-r-full bg-gradient-to-b from-purple-400 via-moon/70 to-purple-700/50"
          />

          <h3 className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.2em] text-purple-300 uppercase sm:text-sm">
            <span aria-hidden="true">⛧</span>
            <span>Chronicle of the Tomb</span>
          </h3>

          <div className="mt-3.5 space-y-3.5 font-gothic-body text-base leading-relaxed text-foreground/90 sm:text-lg">
            <p>{chronicle.aboutStatement}</p>
            <p className="text-moon/90">{chronicle.filesStatement}</p>
          </div>

          {chronicle.fileGroups.length > 0 && (
            <dl className="mt-5 grid grid-cols-1 gap-2.5 border-t border-stone-dark/70 pt-4 sm:grid-cols-3">
              {chronicle.fileGroups.map((group) => (
                <div
                  key={group.label}
                  className="rounded-lg border border-stone-dark/80 bg-surface/70 px-3.5 py-2.5"
                >
                  <dt className="font-heading text-[10px] font-semibold tracking-[0.18em] text-purple-300 uppercase">
                    {group.label}
                  </dt>
                  <dd className="mt-1 font-gothic-body text-sm font-medium text-foreground/90 sm:text-base">
                    {group.detail}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        {/* 2. Dark Alchemy (Languages Breakdown) */}
        {insights.languages.length > 0 && (
          <div className="rounded-xl border border-stone-dark/80 bg-background/55 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.2em] text-purple-300 uppercase sm:text-sm">
                <span aria-hidden="true">✦</span>
                <span>Dark Alchemy (Code Composition)</span>
              </h3>
              <span className="font-gothic-body text-xs text-stone">
                {insights.languages.length}{" "}
                {insights.languages.length === 1 ? "essence" : "essences"}
              </span>
            </div>

            <div className="mt-3.5 flex h-2.5 w-full overflow-hidden rounded-full border border-stone-dark/80 bg-[#0d091d]">
              {insights.languages.map((lang, idx) => {
                const palette = [
                  "bg-gradient-to-r from-purple-600 to-fuchsia-400",
                  "bg-gradient-to-r from-moon to-amber-200",
                  "bg-gradient-to-r from-indigo-500 to-violet-400",
                  "bg-gradient-to-r from-purple-900 to-purple-600",
                  "bg-gradient-to-r from-amber-300/80 to-moon/80",
                  "bg-gradient-to-r from-stone to-stone-dark",
                ];
                return (
                  <div
                    key={lang.name}
                    style={{ width: `${lang.percent}%` }}
                    title={`${lang.name}: ${lang.percent}%`}
                    className={`h-full ${palette[idx % palette.length]}`}
                  />
                );
              })}
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {insights.languages.map((lang) => (
                <span
                  key={lang.name}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-stone-dark/80 bg-surface/80 px-2.5 py-1 text-xs"
                >
                  <span className="font-semibold text-foreground">
                    {lang.name}
                  </span>
                  <span className="text-purple-300">{lang.percent}%</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* 3. Final Whispers Before Silence (Last Commits — non-clickable transcripts) */}
        {insights.recentCommits.length > 0 && (
          <div className="rounded-xl border border-stone-dark/80 bg-background/55 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.2em] text-purple-300 uppercase sm:text-sm">
                <span aria-hidden="true">✦</span>
                <span>Final Whispers Before Silence</span>
              </h3>
              <span className="font-gothic-body text-xs text-stone">
                Last recorded commits
              </span>
            </div>

            <ul className="mt-3.5 space-y-2.5">
              {insights.recentCommits.map((commit) => (
                <li
                  key={commit.sha}
                  className="flex flex-col gap-1 rounded-xl border border-stone-dark/70 bg-surface/65 px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-gothic-body text-base font-semibold italic text-foreground">
                      &ldquo;{commit.message}&rdquo;
                    </p>
                    <p className="mt-0.5 font-gothic-body text-xs text-stone">
                      Whispered by @{commit.author} ·{" "}
                      {formatShortDate(commit.date)}
                    </p>
                  </div>

                  <span className="shrink-0 self-start rounded border border-purple-500/45 bg-purple-950/40 px-2 py-0.5 font-gothic-body text-xs tracking-wider text-purple-300 sm:self-center">
                    #{commit.sha}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </motion.section>
  );
}
