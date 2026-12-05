"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { GitHubRepo } from "@/lib/github";
import {
  formatLifespan,
  type BuriedRepo,
  type RepoStatus,
} from "@/lib/graveyard";
import { ShareButton } from "./ShareButton";

interface RepoMemorialProps {
  username: string;
  repo: GitHubRepo;
  status: RepoStatus;
  buriedMeta: BuriedRepo;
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
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-8 sm:px-6 sm:py-12">
      {/* Top breadcrumb + share */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/@${encodeURIComponent(username)}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-moss transition-colors hover:text-moon"
        >
          <span aria-hidden="true">←</span>
          <span>Back to @{username}&apos;s Graveyard</span>
        </Link>

        <ShareButton label="Share memorial" />
      </div>

      {/* Main monument or status card */}
      <motion.article
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120, damping: 14 }}
        className={`relative overflow-hidden border shadow-2xl ${
          isDead
            ? "rounded-t-[120px] rounded-b-2xl border-stone/45 px-6 pt-12 pb-8 sm:rounded-t-[160px] sm:px-12 sm:pt-16 sm:pb-10"
            : "rounded-2xl border-stone-dark bg-surface/90 p-6 sm:p-10"
        }`}
        style={
          isDead
            ? {
                background:
                  "linear-gradient(180deg, #4b5563 0%, #3d444d 18%, #252c35 55%, #161c24 100%)",
              }
            : undefined
        }
      >
        {isDead && (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-t-[110px] rounded-b-xl border border-stone/25 sm:rounded-t-[148px]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-moon/65 to-transparent"
            />
          </>
        )}

        <div className="relative z-10 flex flex-col items-center text-center">
          <span
            className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-semibold tracking-wider ${statusBadge.classes}`}
          >
            {statusBadge.label}
          </span>

          <h1 className="mt-5 break-words font-heading text-3xl font-bold text-foreground sm:text-4xl">
            {repo.name}
          </h1>

          <p className="mt-1.5 text-sm text-moon/85">
            {isDead ? yearRange : `Owned by @${repo.owner.login}`}
          </p>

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
              No tombstone needed! This project had activity{" "}
              {buriedMeta.daysSinceLastPush === 0
                ? "today"
                : `${buriedMeta.daysSinceLastPush} ${buriedMeta.daysSinceLastPush === 1 ? "day" : "days"} ago`}
              — well within the 365-day threshold.
            </p>
          )}

          {repo.description && (
            <p className="mt-5 max-w-xl rounded-xl border border-stone/25 bg-background/45 px-4 py-3 text-sm leading-relaxed text-foreground/90">
              {repo.description}
            </p>
          )}

          {/* Metric tiles */}
          <dl className="mt-7 grid w-full grid-cols-2 gap-3 text-left sm:grid-cols-4">
            <div className="rounded-xl border border-stone/25 bg-background/55 p-3.5">
              <dt className="text-[11px] uppercase tracking-wider text-stone">
                Created
              </dt>
              <dd className="mt-1 text-sm font-semibold text-foreground">
                {formatDate(repo.created_at)}
              </dd>
            </div>

            <div className="rounded-xl border border-stone/25 bg-background/55 p-3.5">
              <dt className="text-[11px] uppercase tracking-wider text-stone">
                Last Push
              </dt>
              <dd className="mt-1 text-sm font-semibold text-foreground">
                {formatDate(buriedMeta.pushed_at)}
              </dd>
            </div>

            <div className="rounded-xl border border-stone/25 bg-background/55 p-3.5">
              <dt className="text-[11px] uppercase tracking-wider text-stone">
                Lifespan
              </dt>
              <dd className="mt-1 text-sm font-semibold text-moon">
                {formatLifespan(buriedMeta.lifespanDays)}
              </dd>
            </div>

            <div className="rounded-xl border border-stone/25 bg-background/55 p-3.5">
              <dt className="text-[11px] uppercase tracking-wider text-stone">
                Quiet For
              </dt>
              <dd className="mt-1 text-sm font-semibold text-foreground">
                {formatLifespan(buriedMeta.daysSinceLastPush)}
              </dd>
            </div>
          </dl>

          {/* Secondary metadata badges */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
            {repo.language && (
              <span className="rounded-full border border-stone/35 bg-background/60 px-3 py-1 font-medium text-foreground">
                {repo.language}
              </span>
            )}
            <span className="rounded-full border border-moon/25 bg-background/60 px-3 py-1 text-moon">
              ★ {repo.stargazers_count.toLocaleString()} stars
            </span>
            <span className="rounded-full border border-stone/35 bg-background/60 px-3 py-1 text-stone">
              ⑂ {repo.forks_count.toLocaleString()} forks
            </span>
            <span className="rounded-full border border-stone/35 bg-background/60 px-3 py-1 text-stone">
              {repo.open_issues_count.toLocaleString()} open{" "}
              {repo.open_issues_count === 1 ? "issue" : "issues"}
            </span>
            {repo.license?.spdx_id && repo.license.spdx_id !== "NOASSERTION" && (
              <span className="rounded-full border border-stone/35 bg-background/60 px-3 py-1 text-stone">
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
            <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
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
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-moss px-5 py-2.5 font-heading text-sm font-semibold tracking-wide text-background shadow-md transition-all hover:bg-moss/90"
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
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone/40 bg-background/60 px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-moon/50 hover:text-moon"
              >
                <span>Homepage</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        </div>

        {isDead && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 left-0 h-2 bg-gradient-to-r from-moss/25 via-moss/65 to-moss/25"
          />
        )}
      </motion.article>

      {isDead && (
        <div
          aria-hidden="true"
          className="mx-auto -mt-6 h-3.5 w-[94%] rounded-b-lg border-x border-b border-stone-dark bg-[#121820] shadow-lg"
        />
      )}
    </div>
  );
}
