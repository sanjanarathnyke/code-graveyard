"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { BuriedRepo } from "@/lib/graveyard";

interface TombstoneProps {
  username: string;
  repo: BuriedRepo;
  index: number;
}

export function Tombstone({ username, repo, index }: TombstoneProps) {
  const delay = Math.min(index * 0.06, 1);
  const yearRange =
    repo.bornYear === repo.diedYear
      ? `${repo.bornYear}`
      : `${repo.bornYear} – ${repo.diedYear}`;

  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        type: "spring",
        stiffness: 120,
        damping: 12,
        delay,
      }}
      whileHover={{ y: -8, rotate: -2 }}
      className="group flex flex-col"
    >
      <Link
        href={`/@${encodeURIComponent(username)}/public/${encodeURIComponent(repo.name)}`}
        className="relative flex flex-1 flex-col items-center justify-between overflow-hidden rounded-t-[44%] rounded-b-lg border border-stone/40 px-3.5 pt-8 pb-5 text-center shadow-[0_14px_30px_rgba(0,0,0,0.55)] transition-colors hover:border-moon/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moon sm:px-5 sm:pt-10 sm:pb-6"
        style={{
          background:
            "linear-gradient(180deg, #4b5563 0%, #3d444d 24%, #272e37 68%, #1a2028 100%)",
        }}
      >
        {/* Subtle engraved inner arch border */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded-t-[42%] rounded-b-md border border-stone/25"
        />

        {/* Moonlit rim sheen at the very top */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-moon/55 to-transparent"
        />

        {/* Top inscription */}
        <div className="relative z-10 flex w-full flex-col items-center">
          <span className="font-heading text-[11px] font-semibold tracking-[0.28em] text-moon/90 sm:text-xs">
            R.I.P.
          </span>

          <div
            aria-hidden="true"
            className="my-2 h-px w-10 bg-gradient-to-r from-transparent via-stone/60 to-transparent"
          />

          <h3 className="w-full break-words font-heading text-sm font-bold leading-snug text-foreground transition-colors group-hover:text-moon sm:text-base">
            {repo.name}
          </h3>

          <p className="mt-1.5 text-xs font-medium tracking-wider text-moon/80">
            {yearRange}
          </p>
        </div>

        {/* Bottom metadata */}
        <div className="relative z-10 mt-4 flex w-full flex-col items-center gap-2">
          <div className="flex flex-wrap items-center justify-center gap-1.5 text-[11px]">
            {repo.language ? (
              <span className="max-w-full truncate rounded-full border border-stone/40 bg-background/60 px-2.5 py-0.5 font-medium text-foreground">
                {repo.language}
              </span>
            ) : (
              <span className="rounded-full border border-stone-dark bg-background/50 px-2.5 py-0.5 text-stone">
                Unknown
              </span>
            )}

            {repo.stargazers_count > 0 && (
              <span
                className="inline-flex items-center gap-0.5 rounded-full border border-moon/25 bg-background/60 px-2 py-0.5 text-moon"
                title={`${repo.stargazers_count} stars`}
              >
                <span aria-hidden="true">★</span>
                {repo.stargazers_count}
              </span>
            )}
          </div>

          <span className="text-[11px] font-medium text-moss opacity-85 transition-opacity group-hover:opacity-100">
            Pay respects →
          </span>
        </div>

        {/* Mossy stone base accent */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-1.5 bg-gradient-to-r from-moss/25 via-moss/60 to-moss/20"
        />
      </Link>

      {/* Stone plinth */}
      <div
        aria-hidden="true"
        className="mx-auto h-2.5 w-[94%] rounded-b-md border-x border-b border-stone-dark bg-[#141a22] shadow-md"
      />
    </motion.div>
  );
}
