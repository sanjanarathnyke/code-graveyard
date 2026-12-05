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
        className="relative flex min-h-[290px] w-full flex-col items-center justify-end focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moon sm:min-h-[320px]"
      >
        {/* Wide stepped-shoulder 3D tombstone silhouette + grass tufts */}
        <svg
          aria-hidden="true"
          viewBox="0 0 240 280"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_14px_22px_rgba(0,0,0,0.62)] transition-transform duration-300"
        >
          <defs>
            <linearGradient
              id={`stone-outer-${repo.id}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor="#525c69" />
              <stop offset="48%" stopColor="#3d444d" />
              <stop offset="100%" stopColor="#2a313a" />
            </linearGradient>
            <linearGradient
              id={`stone-inner-${repo.id}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor="#1d232c" />
              <stop offset="100%" stopColor="#262e39" />
            </linearGradient>
          </defs>

          {/* Left grass tufts peeking from behind base */}
          <path
            d="M32 266 L6 254 L24 252 L4 234 L28 242 L18 220 L38 246 Z"
            fill="#5f8444"
          />
          <path
            d="M30 268 L2 266 L22 256 L10 246 L34 254 Z"
            fill="#7ba05b"
          />

          {/* Right grass tufts peeking from behind base */}
          <path
            d="M206 266 L234 254 L216 252 L236 234 L212 242 L222 222 L202 246 Z"
            fill="#5f8444"
          />
          <path
            d="M208 268 L238 266 L218 256 L230 246 L204 254 Z"
            fill="#7ba05b"
          />

          {/* 3D chunky stone side depth (right edge shadow) */}
          <path
            d="M126 10 C162 10 180 32 184 58 C206 62 224 70 226 84 L214 250 L200 250 L212 84 C210 71 192 64 172 60 C168 34 150 12 116 12 Z"
            fill="#141920"
          />

          {/* Front stepped-shoulder stone slab (widened for generous text room) */}
          <path
            d="M116 10 C150 10 168 32 172 58 C192 62 212 70 214 84 L204 250 L28 250 L18 84 C20 70 40 62 60 58 C64 32 82 10 116 10 Z"
            fill={`url(#stone-outer-${repo.id})`}
            stroke="#6a7585"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />

          {/* Recessed inner shadow rim (top/left carve depth) */}
          <path
            d="M116 22 C143 22 158 40 162 66 C180 70 197 77 199 89 L191 240 L41 240 L33 89 C35 77 52 70 70 66 C74 40 89 22 116 22 Z"
            fill="#12171e"
          />

          {/* Recessed inner carved face (x=36..196 at shoulder, 41..191 at base) */}
          <path
            d="M118 27 C144 27 158 44 162 69 C179 73 195 79 197 90 L190 240 L43 240 L36 90 C38 79 54 73 71 69 C75 44 89 27 118 27 Z"
            fill={`url(#stone-inner-${repo.id})`}
          />

          {/* Chunky trapezoid stone base / plinth */}
          <path
            d="M22 248 L212 248 L226 270 L10 270 Z"
            fill="#151b23"
            stroke="#3d444d"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <line
            x1="26"
            y1="250"
            x2="208"
            y2="250"
            stroke="#8b949e"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
        </svg>

        {/* Carved foreground content strictly inside the recessed stone walls */}
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-between pt-8 pb-9 pl-[18.5%] pr-[21%] text-center sm:pt-9 sm:pb-10">
          {/* Bold carved cross in upper arch */}
          <div className="flex flex-col items-center">
            <svg
              aria-hidden="true"
              viewBox="0 0 36 44"
              className="h-8 w-7 transition-transform duration-300 group-hover:scale-105 sm:h-9 sm:w-8"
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

            <span className="mt-1 font-logo text-2xl tracking-[0.14em] text-moon drop-shadow-[2px_2px_0_rgba(11,15,20,0.95)] sm:text-3xl">
              RIP
            </span>
          </div>

          {/* Repo name & years */}
          <div className="my-2 flex w-full flex-col items-center">
            <h3 className="line-clamp-3 w-full break-words [overflow-wrap:anywhere] font-heading text-xs font-bold leading-snug text-foreground transition-colors group-hover:text-moon sm:text-sm">
              {repo.name}
            </h3>

            <p className="mt-1.5 text-[11px] font-semibold tracking-widest text-moon/80">
              {yearRange}
            </p>

            {/* Iconic double carved stone underline */}
            <div
              aria-hidden="true"
              className="mt-2.5 flex flex-col items-center gap-1"
            >
              <span className="h-[3px] w-16 rounded-full bg-moon/80 shadow-[1px_2px_0_rgba(11,15,20,0.9)]" />
              <span className="h-[3px] w-8 rounded-full bg-moon/65 shadow-[1px_2px_0_rgba(11,15,20,0.9)]" />
            </div>
          </div>

          {/* Compact carved metadata line */}
          <div className="flex flex-wrap items-center justify-center text-[10px] font-semibold tracking-wider text-foreground/90 sm:text-[11px]">
            <span>{repo.language ?? "Unknown"}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
