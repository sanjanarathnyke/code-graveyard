"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { GitHubRepo, GitHubRepoInsights } from "@/lib/github";
import {
  formatLifespan,
  type BuriedRepo,
  type RepoStatus,
} from "@/lib/graveyard";
import { CryptRelicsSection } from "./CryptRelicsSection";

interface RepoMemorialProps {
  username: string;
  repo: GitHubRepo;
  status: RepoStatus;
  buriedMeta: BuriedRepo;
  insights: GitHubRepoInsights;
}

function formatDate(iso: string): string {
  const ms = Date.parse(iso);
  if (!Number.isFinite(ms)) return "Unknown";
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(ms));
}

export function RepoMemorial({
  username,
  repo,
  status,
  buriedMeta,
  insights,
}: RepoMemorialProps) {
  const isDead = status === "dead";
  const isFork = status === "fork";

  const statusBadge = isDead
    ? {
        label: "R.I.P. — Resting in the Graveyard",
        classes: "border-moon/35 bg-moon/10 text-moon",
      }
    : isFork
      ? {
          label: "Borrowed Blueprint (Fork)",
          classes: "border-stone/40 bg-stone/15 text-foreground",
        }
      : {
          label: "Still Alive & Kicking",
          classes: "border-moss/50 bg-moss/15 text-moss",
        };

  const yearRange =
    buriedMeta.bornYear === buriedMeta.diedYear
      ? `${buriedMeta.bornYear}`
      : `${buriedMeta.bornYear} – ${buriedMeta.diedYear}`;

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 px-3 py-8 sm:px-6 sm:py-12">
      {/* Top breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/@${encodeURIComponent(username)}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-moss transition-colors hover:text-moon"
        >
          <span aria-hidden="true">←</span>
          <span>Back to @{username}&apos;s Graveyard</span>
        </Link>
      </div>

      {/* Main monument (large stepped-shoulder headstone for dead repos) or status card */}
      <motion.article
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 14 }}
        className={`relative ${
          isDead
            ? "pt-8 pb-14 pl-[13.5%] pr-[16%] sm:pt-12 sm:pb-24 sm:pl-[15%] sm:pr-[17.5%]"
            : "overflow-hidden rounded-2xl border border-stone-dark bg-surface/90 p-5 shadow-2xl sm:p-10"
        }`}
      >
        {/* Spacious stepped-shoulder 3D headstone silhouette + grass tufts for dead repos */}
        {isDead && (
          <svg
            aria-hidden="true"
            viewBox="0 0 600 680"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_22px_34px_rgba(0,0,0,0.72)]"
          >
            <defs>
              <linearGradient
                id="memorial-stone-outer"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#635790" />
                <stop offset="48%" stopColor="#433969" />
                <stop offset="100%" stopColor="#282147" />
              </linearGradient>
              <linearGradient
                id="memorial-stone-inner"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#19132e" />
                <stop offset="100%" stopColor="#241c44" />
              </linearGradient>
            </defs>

            {/* Left twilight foliage tufts peeking from behind base */}
            <path
              d="M54 650 L10 630 L40 626 L6 592 L48 608 L30 558 L66 610 Z"
              fill="#4b3578"
            />
            <path
              d="M50 656 L4 650 L36 634 L18 612 L58 626 Z"
              fill="#7b52b8"
            />

            {/* Right twilight foliage tufts peeking from behind base */}
            <path
              d="M546 650 L590 630 L560 626 L594 592 L552 608 L570 558 L534 610 Z"
              fill="#4b3578"
            />
            <path
              d="M550 656 L596 650 L564 634 L582 612 L542 626 Z"
              fill="#7b52b8"
            />

            {/* 3D chunky right-side slab depth shadow */}
            <path
              d="M312 12 C406 12 448 56 456 112 C516 120 562 136 568 164 L550 618 L528 618 L546 164 C540 138 494 124 436 116 C428 60 386 16 292 16 Z"
              fill="#110b22"
            />

            {/* Front stepped-shoulder stone slab (wide shoulders x=36..548) */}
            <path
              d="M292 12 C386 12 428 56 436 112 C494 120 542 136 548 164 L530 620 L54 620 L36 164 C42 136 90 120 148 112 C156 56 198 12 292 12 Z"
              fill="url(#memorial-stone-outer)"
              stroke="#9a8bd4"
              strokeOpacity="0.45"
              strokeWidth="2"
            />

            {/* Recessed inner shadow rim */}
            <path
              d="M292 32 C370 32 406 70 414 126 C468 134 514 148 520 174 L506 600 L78 600 L64 174 C70 148 116 134 170 126 C178 70 214 32 292 32 Z"
              fill="#110c24"
            />

            {/* Recessed inner carved face (x=70..516 at shoulder, 82..504 at base) */}
            <path
              d="M296 40 C372 40 406 76 414 130 C466 138 510 152 516 176 L504 600 L82 600 L70 176 C76 152 120 138 172 130 C180 76 216 40 296 40 Z"
              fill="url(#memorial-stone-inner)"
            />

            {/* Heavy trapezoid stone base / plinth */}
            <path
              d="M42 616 L542 616 L572 664 L20 664 Z"
              fill="#150f2a"
              stroke="#4c3d7a"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <line
              x1="50"
              y1="619"
              x2="534"
              y2="619"
              stroke="#c084fc"
              strokeOpacity="0.42"
              strokeWidth="2"
            />
          </svg>
        )}

        <div className="relative z-10 flex w-full flex-col items-center text-center">
          {isDead ? (
            <div className="flex flex-col items-center">
              <svg
                aria-hidden="true"
                viewBox="0 0 36 44"
                className="h-9 w-7 sm:h-12 sm:w-10"
              >
                <path
                  d="M15 3 H23 V14 H33 V22 H23 V42 H15 V22 H5 V14 H15 Z"
                  fill="#0b0f14"
                  transform="translate(2, 2)"
                />
                <path
                  d="M15 3 H23 V14 H33 V22 H23 V42 H15 V22 H5 V14 H15 Z"
                  fill="#f2e9c9"
                />
              </svg>
              <span className="mt-1 font-logo text-3xl tracking-[0.14em] text-moon drop-shadow-[2px_2px_0_rgba(11,15,20,0.95)] sm:text-5xl">
                RIP
              </span>
            </div>
          ) : (
            <span
              className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-semibold tracking-wider ${statusBadge.classes}`}
            >
              {statusBadge.label}
            </span>
          )}

          <h1 className="mt-4 w-full break-words [overflow-wrap:anywhere] font-heading text-xl font-bold text-foreground sm:mt-6 sm:text-4xl">
            {repo.name}
          </h1>

          <p className="mt-1.5 text-sm font-semibold tracking-widest text-moon/85">
            {isDead ? yearRange : `Owned by @${repo.owner.login}`}
          </p>

          {isDead && (
            <div
              aria-hidden="true"
              className="mt-3 flex flex-col items-center gap-1.5"
            >
              <span className="h-[3px] w-24 rounded-full bg-moon/80 shadow-[1px_2px_0_rgba(11,15,20,0.9)]" />
              <span className="h-[3px] w-12 rounded-full bg-moon/65 shadow-[1px_2px_0_rgba(11,15,20,0.9)]" />
            </div>
          )}

          {isDead ? (
            <p className="mt-4 max-w-lg font-heading text-sm italic text-moon/90 sm:text-base">
              &ldquo;{buriedMeta.epitaph}&rdquo;
            </p>
          ) : isFork ? (
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-foreground/90 sm:text-base">
              This repository is a fork. Forks belong to their original
              creator&apos;s lineage, so we don&apos;t dig a grave for them here.
            </p>
          ) : (
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-foreground/90 sm:text-base">
              No tombstone needed! This project has{" "}
              <span className="font-semibold text-moon">
                {buriedMeta.commitCount.toLocaleString()} commits
              </span>
              — well past the ≤ 5 commit graveyard threshold.
            </p>
          )}

          {repo.description && (
            <p className="mt-4 max-w-lg rounded-xl border border-stone/25 bg-background/50 px-4 py-2.5 text-xs leading-relaxed text-foreground/90 sm:text-sm">
              {repo.description}
            </p>
          )}

          {/* Metric tiles — fits strictly inside the recessed carved panel */}
          <dl className="mt-5 grid w-full grid-cols-2 gap-2 text-left sm:mt-6 sm:grid-cols-4 sm:gap-3">
            <div className="rounded-xl border border-stone/25 bg-background/60 p-2.5 sm:p-3">
              <dt className="text-[9px] uppercase tracking-wider text-stone sm:text-[10px]">
                Created
              </dt>
              <dd className="mt-1 text-[11px] font-semibold text-foreground sm:text-sm">
                {formatDate(repo.created_at)}
              </dd>
            </div>

            <div className="rounded-xl border border-stone/25 bg-background/60 p-2.5 sm:p-3">
              <dt className="text-[9px] uppercase tracking-wider text-stone sm:text-[10px]">
                Last Push
              </dt>
              <dd className="mt-1 text-[11px] font-semibold text-foreground sm:text-sm">
                {formatDate(buriedMeta.pushed_at)}
              </dd>
            </div>

            <div className="rounded-xl border border-stone/25 bg-background/60 p-2.5 sm:p-3">
              <dt className="text-[9px] uppercase tracking-wider text-stone sm:text-[10px]">
                Lifespan
              </dt>
              <dd className="mt-1 text-[11px] font-semibold text-moon sm:text-sm">
                {formatLifespan(buriedMeta.lifespanDays)}
              </dd>
            </div>

            <div className="rounded-xl border border-stone/25 bg-background/60 p-2.5 sm:p-3">
              <dt className="text-[9px] uppercase tracking-wider text-stone sm:text-[10px]">
                Commits
              </dt>
              <dd className="mt-1 text-[11px] font-semibold text-moon sm:text-sm">
                {isFork ? "Fork" : buriedMeta.commitCount.toLocaleString()}
              </dd>
            </div>
          </dl>

          {/* Secondary metadata badges */}
          <div className="mt-5 flex w-full flex-wrap items-center justify-center gap-2 text-[11px] sm:text-xs">
            {repo.language && (
              <span className="rounded-full border border-stone/35 bg-background/65 px-3 py-1 font-medium text-foreground">
                {repo.language}
              </span>
            )}
            <span className="rounded-full border border-stone/35 bg-background/65 px-3 py-1 text-stone">
              ⑂ {repo.forks_count.toLocaleString()} forks
            </span>
            <span className="rounded-full border border-stone/35 bg-background/65 px-3 py-1 text-stone">
              {repo.open_issues_count.toLocaleString()} open{" "}
              {repo.open_issues_count === 1 ? "issue" : "issues"}
            </span>
            {repo.license?.spdx_id && repo.license.spdx_id !== "NOASSERTION" && (
              <span className="rounded-full border border-stone/35 bg-background/65 px-3 py-1 text-stone">
                {repo.license.spdx_id}
              </span>
            )}
            {repo.archived && (
              <span className="rounded-full border border-moon/35 bg-moon/10 px-3 py-1 text-moon">
                Archived
              </span>
            )}
          </div>

          {repo.topics && repo.topics.length > 0 && (
            <div className="mt-3.5 flex w-full flex-wrap items-center justify-center gap-1.5">
              {repo.topics.slice(0, 8).map((topic) => (
                <span
                  key={topic}
                  className="rounded-md bg-moss/15 px-2.5 py-0.5 text-[11px] font-medium text-moss"
                >
                  #{topic}
                </span>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-moss px-5 py-2.5 font-heading text-xs font-semibold tracking-wider text-background uppercase shadow-md transition-all hover:bg-moss/90 sm:text-sm"
            >
              <span>{isDead ? "Resurrect on GitHub" : "View on GitHub"}</span>
              <span aria-hidden="true">↗</span>
            </a>

            {repo.homepage && (
              <a
                href={
                  repo.homepage.startsWith("http")
                    ? repo.homepage
                    : `https://${repo.homepage}`
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone/40 bg-background/65 px-4 py-2.5 text-xs font-medium text-foreground transition-colors hover:border-moon/50 hover:text-moon sm:text-sm"
              >
                <span>Homepage</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>
      </motion.article>

      {/* Demonic / ghostly "Inside the Crypt" section showing what is inside the project */}
      <CryptRelicsSection repo={repo} insights={insights} />
    </div>
  );
}
