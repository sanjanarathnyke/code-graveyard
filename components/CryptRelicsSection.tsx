"use client";

import { motion } from "motion/react";
import type { GitHubRepo, GitHubRepoInsights } from "@/lib/github";

interface CryptRelicsSectionProps {
  repo: GitHubRepo;
  insights: GitHubRepoInsights;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1).replace(/\.0$/, "")} KB`;
  return `${(kb / 1024).toFixed(1).replace(/\.0$/, "")} MB`;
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

function inferRelicKind(name: string, type: string): string {
  if (type === "dir") return "Chamber";
  const lower = name.toLowerCase();
  if (lower.startsWith("readme")) return "Scroll";
  if (lower.includes("license")) return "Pact";
  if (
    lower.endsWith(".json") ||
    lower.endsWith(".yml") ||
    lower.endsWith(".yaml") ||
    lower.endsWith(".toml") ||
    lower.startsWith(".")
  ) {
    return "Rune";
  }
  if (
    lower.endsWith(".md") ||
    lower.endsWith(".mdx") ||
    lower.endsWith(".txt")
  ) {
    return "Tome";
  }
  return "Relic";
}

export function CryptRelicsSection({
  repo,
  insights,
}: CryptRelicsSectionProps) {
  const hasAnything =
    insights.files.length > 0 ||
    insights.languages.length > 0 ||
    insights.recentCommits.length > 0;

  return (
    <motion.section
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.14 }}
      aria-label="Inside the Tomb — Project Relics"
      className="relative overflow-hidden rounded-2xl border border-red-900/50 bg-[#0d1118]/95 p-6 shadow-[0_22px_55px_rgba(0,0,0,0.75),0_0_45px_rgba(153,27,27,0.16)] backdrop-blur-md sm:p-8"
    >
      {/* Demonic ember aura + smoky inner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 45% at 50% 0%, rgba(185, 28, 28, 0.16) 0%, rgba(21, 27, 35, 0.18) 55%, transparent 80%)",
        }}
      />

      {/* Crimson ember top edge line */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-red-500/65 to-transparent"
      />

      {/* Subtle corner occult brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t border-l border-red-700/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t border-r border-red-700/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-red-700/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 bottom-3 h-4 w-4 border-r border-b border-red-700/60"
      />

      <div className="relative z-10 space-y-7">
        {/* Demonic / ghostly header crest */}
        <header className="flex flex-col items-center text-center">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-red-700/70 sm:w-16" />
            {/* Horned skull occult sigil SVG */}
            <svg
              aria-hidden="true"
              viewBox="0 0 64 56"
              fill="none"
              className="h-11 w-12 text-red-400/90 drop-shadow-[0_0_12px_rgba(220,38,38,0.45)]"
            >
              {/* Curved demonic horns */}
              <path
                d="M18 22 C8 16 4 8 8 3 C10 10 15 14 23 15"
                stroke="#d64545"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M46 22 C56 16 60 8 56 3 C54 10 49 14 41 15"
                stroke="#d64545"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              {/* Spectral skull cranium */}
              <path
                d="M32 10 C20 10 14 19 14 29 C14 35 17 40 21 43 L22 50 H42 L43 43 C47 40 50 35 50 29 C50 19 44 10 32 10 Z"
                fill="#151b23"
                stroke="#f2e9c9"
                strokeOpacity="0.65"
                strokeWidth="1.7"
              />
              {/* Glowing crimson eye sockets */}
              <ellipse cx="25" cy="29" rx="4.2" ry="5" fill="#07090d" />
              <ellipse cx="39" cy="29" rx="4.2" ry="5" fill="#07090d" />
              <circle cx="25" cy="29" r="1.7" fill="#ef4444" />
              <circle cx="39" cy="29" r="1.7" fill="#ef4444" />
              {/* Nasal cavity + teeth slits */}
              <path d="M32 34 L29.5 39 H34.5 Z" fill="#07090d" />
              <path
                d="M26 45 V50 M30 45 V50 M34 45 V50 M38 45 V50"
                stroke="#07090d"
                strokeWidth="1.6"
              />
            </svg>
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-red-700/70 sm:w-16" />
          </div>

          <h2 className="mt-2 font-logo text-3xl tracking-wider text-moon drop-shadow-[0_2px_16px_rgba(220,38,38,0.28)] sm:text-4xl">
            Unearthed from the Crypt
          </h2>

          <p className="mt-1.5 max-w-lg font-gothic-body text-base text-stone sm:text-lg">
            Peer beneath the headstone at the cursed relics, dark alchemy, and
            final whispers sealed inside{" "}
            <span className="text-moon">{repo.name}</span>.
          </p>

          {/* Compact crypt summary runes */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px] tracking-wider uppercase">
            <span className="rounded-full border border-red-900/60 bg-red-950/30 px-3 py-1 text-red-200/90">
              Branch: {repo.default_branch}
            </span>
            <span className="rounded-full border border-stone-dark bg-background/70 px-3 py-1 text-stone">
              Crypt Weight: {formatRepoSizeKb(repo.size)}
            </span>
            <span className="rounded-full border border-stone-dark bg-background/70 px-3 py-1 text-moon/90">
              {insights.files.length}{" "}
              {insights.files.length === 1 ? "Relic" : "Relics"} Found
            </span>
          </div>
        </header>

        {!hasAnything ? (
          <div className="rounded-xl border border-red-900/35 bg-background/60 px-6 py-8 text-center">
            <p className="font-heading text-base text-moon">
              An Empty Coffin
            </p>
            <p className="mt-1.5 font-gothic-body text-base text-stone">
              No files, spells, or commits were ever sealed inside this crypt —
              only an eerie echo in the mist.
            </p>
          </div>
        ) : (
          <div className="space-y-7">
            {/* 1. Dark Alchemy (Languages Breakdown) */}
            {insights.languages.length > 0 && (
              <div className="rounded-xl border border-stone-dark/80 bg-background/55 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.2em] text-red-300 uppercase sm:text-sm">
                    <span aria-hidden="true">⛧</span>
                    <span>Dark Alchemy (Code Composition)</span>
                  </h3>
                  <span className="font-gothic-body text-xs text-stone">
                    {insights.languages.length}{" "}
                    {insights.languages.length === 1 ? "essence" : "essences"}
                  </span>
                </div>

                {/* Stacked glowing alchemy bar */}
                <div className="mt-3.5 flex h-2.5 w-full overflow-hidden rounded-full border border-stone-dark/80 bg-[#090c10]">
                  {insights.languages.map((lang, idx) => {
                    const palette = [
                      "bg-gradient-to-r from-red-700 to-red-500",
                      "bg-gradient-to-r from-moon/90 to-amber-200/80",
                      "bg-gradient-to-r from-moss to-emerald-600",
                      "bg-gradient-to-r from-slate-400 to-slate-500",
                      "bg-gradient-to-r from-rose-900 to-red-800",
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
                      <span className="text-red-300/90">{lang.percent}%</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* 2. Final Whispers Before Silence (Last Commits) */}
            {insights.recentCommits.length > 0 && (
              <div className="rounded-xl border border-stone-dark/80 bg-background/55 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.2em] text-red-300 uppercase sm:text-sm">
                    <span aria-hidden="true">✦</span>
                    <span>Final Whispers Before Silence</span>
                  </h3>
                  <span className="font-gothic-body text-xs text-stone">
                    Last recorded commits
                  </span>
                </div>

                <ul className="mt-3.5 space-y-2.5">
                  {insights.recentCommits.map((commit) => (
                    <li key={commit.sha}>
                      <a
                        href={commit.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col gap-1 rounded-xl border border-stone-dark/70 bg-surface/65 px-3.5 py-2.5 transition-all hover:border-red-700/60 hover:bg-surface sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-gothic-body text-base font-semibold italic text-foreground group-hover:text-moon">
                            &ldquo;{commit.message}&rdquo;
                          </p>
                          <p className="mt-0.5 font-gothic-body text-xs text-stone">
                            Whispered by @{commit.author} ·{" "}
                            {formatShortDate(commit.date)}
                          </p>
                        </div>

                        <span className="shrink-0 self-start rounded border border-red-900/60 bg-red-950/35 px-2 py-0.5 font-gothic-body text-xs tracking-wider text-red-300 sm:self-center">
                          #{commit.sha} ↗
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 3. Buried Relics (Project Files & Chambers) */}
            {insights.files.length > 0 && (
              <div className="rounded-xl border border-stone-dark/80 bg-background/55 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.2em] text-red-300 uppercase sm:text-sm">
                    <span aria-hidden="true">🪦</span>
                    <span>Buried Relics Inside the Tomb</span>
                  </h3>
                  <span className="font-gothic-body text-xs text-stone">
                    Root files &amp; chambers
                  </span>
                </div>

                <ul className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {insights.files.map((item) => {
                    const isDir = item.type === "dir";
                    const kind = inferRelicKind(item.name, item.type);
                    const href = item.html_url ?? repo.html_url;

                    return (
                      <li key={item.path}>
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center justify-between gap-3 rounded-xl border border-stone-dark/70 bg-surface/65 px-3.5 py-2.5 transition-all hover:-translate-y-0.5 hover:border-red-700/60 hover:bg-surface"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            {isDir ? (
                              <svg
                                aria-hidden="true"
                                viewBox="0 0 20 20"
                                fill="none"
                                className="h-4 w-4 shrink-0 text-moon/85 group-hover:text-red-300"
                              >
                                <path
                                  d="M2.5 5.5C2.5 4.4 3.4 3.5 4.5 3.5H8L9.6 5.2H15.5C16.6 5.2 17.5 6.1 17.5 7.2V14.5C17.5 15.6 16.6 16.5 15.5 16.5H4.5C3.4 16.5 2.5 15.6 2.5 14.5V5.5Z"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                />
                              </svg>
                            ) : (
                              <svg
                                aria-hidden="true"
                                viewBox="0 0 20 20"
                                fill="none"
                                className="h-4 w-4 shrink-0 text-stone group-hover:text-moon"
                              >
                                <path
                                  d="M5 2.5H11.5L15.5 6.5V16.5C15.5 17.1 15.1 17.5 14.5 17.5H5C4.4 17.5 4 17.1 4 16.5V3.5C4 2.9 4.4 2.5 5 2.5Z"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                />
                                <path
                                  d="M11.5 2.5V6.5H15.5"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                />
                              </svg>
                            )}
                            <span className="truncate font-gothic-body text-base font-medium text-foreground group-hover:text-moon">
                              {item.name}
                              {isDir ? "/" : ""}
                            </span>
                          </div>

                          <span className="shrink-0 text-[10px] tracking-wider text-stone uppercase">
                            {isDir ? kind : formatBytes(item.size)}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </motion.section>
  );
}
