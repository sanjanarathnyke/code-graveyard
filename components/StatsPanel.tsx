"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { formatLifespan, type GraveyardStats } from "@/lib/graveyard";

interface StatsPanelProps {
  username: string;
  stats: GraveyardStats;
}

export function StatsPanel({ username, stats }: StatsPanelProps) {
  const maxLangCount = stats.languages[0]?.count ?? 1;
  const buriedPercent =
    stats.totalOwnedRepos > 0
      ? Math.round((stats.totalBuried / stats.totalOwnedRepos) * 100)
      : 0;

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 140, damping: 18 }}
      aria-label="Graveyard statistics"
      className="space-y-6"
    >
      {/* Headline 3 KPI cards required by PRD */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-stone-dark bg-surface/90 p-5 shadow-md">
          <p className="text-xs font-medium uppercase tracking-widest text-stone">
            Total Buried
          </p>
          <p className="mt-2 font-heading text-3xl font-bold text-moon sm:text-4xl">
            {stats.totalBuried}
          </p>
          <p className="mt-1 text-xs text-stone">
            {buriedPercent}% of {stats.totalOwnedRepos} original public repos
          </p>
        </div>

        <div className="rounded-2xl border border-stone-dark bg-surface/90 p-5 shadow-md">
          <p className="text-xs font-medium uppercase tracking-widest text-stone">
            Average Lifespan
          </p>
          <p className="mt-2 font-heading text-3xl font-bold text-foreground sm:text-4xl">
            {formatLifespan(stats.averageLifespanDays)}
          </p>
          <p className="mt-1 text-xs text-stone">
            From first commit to final push
          </p>
        </div>

        <div className="rounded-2xl border border-stone-dark bg-surface/90 p-5 shadow-md">
          <p className="text-xs font-medium uppercase tracking-widest text-stone">
            Top Language
          </p>
          <p className="mt-2 truncate font-heading text-3xl font-bold text-moss sm:text-4xl">
            {stats.topLanguage ?? "None"}
          </p>
          <p className="mt-1 text-xs text-stone">
            {stats.languages[0]
              ? `${stats.languages[0].count} buried ${stats.languages[0].count === 1 ? "project" : "projects"}`
              : "No languages recorded"}
          </p>
        </div>
      </div>

      {/* Notable memorials */}
      {(stats.oldestBuried || stats.mostStarredBuried) && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {stats.oldestBuried && (
            <Link
              href={`/@${encodeURIComponent(username)}/public/${encodeURIComponent(stats.oldestBuried.name)}`}
              className="group rounded-2xl border border-stone-dark bg-surface/80 p-5 transition-colors hover:border-moon/50"
            >
              <p className="text-xs font-medium uppercase tracking-widest text-stone">
                Oldest Resting Project
              </p>
              <p className="mt-2 font-heading text-lg font-bold text-foreground group-hover:text-moon">
                {stats.oldestBuried.name}
              </p>
              <p className="mt-1 text-xs text-stone">
                Last pushed in {stats.oldestBuried.diedYear}
              </p>
            </Link>
          )}

          {stats.mostStarredBuried && (
            <Link
              href={`/@${encodeURIComponent(username)}/public/${encodeURIComponent(stats.mostStarredBuried.name)}`}
              className="group rounded-2xl border border-stone-dark bg-surface/80 p-5 transition-colors hover:border-moon/50"
            >
              <p className="text-xs font-medium uppercase tracking-widest text-stone">
                Most Starred Ghost
              </p>
              <p className="mt-2 font-heading text-lg font-bold text-foreground group-hover:text-moon">
                {stats.mostStarredBuried.name}
              </p>
              <p className="mt-1 text-xs text-moon/85">
                ★ {stats.mostStarredBuried.stars.toLocaleString()} stars
              </p>
            </Link>
          )}
        </div>
      )}

      {/* Language breakdown */}
      {stats.languages.length > 0 && (
        <div className="rounded-2xl border border-stone-dark bg-surface/90 p-5 shadow-md sm:p-6">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="font-heading text-lg font-semibold text-moon">
              Languages in the Soil
            </h2>
            <span className="text-xs text-stone">
              Click a language to filter tombstones
            </span>
          </div>

          <ul className="mt-4 space-y-3">
            {stats.languages.map((item) => {
              const widthPct = Math.max(
                8,
                Math.round((item.count / maxLangCount) * 100)
              );
              const href = `/@${encodeURIComponent(username)}?section=graveyard&lang=${encodeURIComponent(item.name)}`;

              return (
                <li key={item.name}>
                  <Link
                    href={href}
                    className="group block rounded-lg p-1.5 transition-colors hover:bg-background/50"
                  >
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-foreground group-hover:text-moon">
                        {item.name}
                      </span>
                      <span className="text-xs text-stone">
                        {item.count}{" "}
                        {item.count === 1 ? "grave" : "graves"}
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-background/80">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-moss to-moon/80 transition-all group-hover:brightness-110"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </motion.section>
  );
}
