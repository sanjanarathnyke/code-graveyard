"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import type { GraveyardSection, GraveyardSort } from "@/lib/graveyard";
import { ShareButton } from "./ShareButton";

interface GraveyardControlsProps {
  username: string;
  section: GraveyardSection;
  sort: GraveyardSort;
  lang: string | null;
  availableLanguages: string[];
  totalBuried: number;
  filteredCount: number;
}

const SORT_OPTIONS: { value: GraveyardSort; label: string; hint: string }[] = [
  { value: "newest", label: "Recently buried", hint: "Latest final push" },
  { value: "oldest", label: "Oldest buried", hint: "Most ancient stones" },
  { value: "stars", label: "Most stars", hint: "Beloved ghosts" },
];

function buildGraveyardHref(
  username: string,
  params: {
    section?: GraveyardSection;
    sort?: GraveyardSort;
    lang?: string | null;
  }
): string {
  const query = new URLSearchParams();
  if (params.section && params.section !== "graveyard") {
    query.set("section", params.section);
  }
  if (params.sort && params.sort !== "newest") {
    query.set("sort", params.sort);
  }
  if (params.lang) {
    query.set("lang", params.lang);
  }

  const base = `/@${encodeURIComponent(username)}`;
  const qs = query.toString();
  return qs ? `${base}?${qs}` : base;
}

export function GraveyardControls({
  username,
  section,
  sort,
  lang,
  availableLanguages,
  totalBuried,
  filteredCount,
}: GraveyardControlsProps) {
  const router = useRouter();
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement | null>(null);

  const currentSortLabel =
    SORT_OPTIONS.find((opt) => opt.value === sort)?.label ?? "Recently buried";

  useEffect(() => {
    if (!sortOpen) return;

    function handlePointerDown(event: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setSortOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSortOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [sortOpen]);

  const graveyardHref = buildGraveyardHref(username, {
    section: "graveyard",
    sort,
    lang,
  });
  const statsHref = buildGraveyardHref(username, {
    section: "stats",
    sort,
    lang,
  });

  function handleSortSelect(nextSort: GraveyardSort) {
    setSortOpen(false);
    router.push(
      buildGraveyardHref(username, {
        section: "graveyard",
        sort: nextSort,
        lang,
      })
    );
  }

  return (
    <div className="space-y-4">
      {/* Top bar: Section tabs + Gothic Sort dropdown + Share */}
      <div className="relative z-10 flex flex-col items-stretch gap-3 rounded-2xl border border-stone-dark/90 bg-surface/90 p-3 shadow-md backdrop-blur-md sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        {/* Section switcher */}
        <nav
          aria-label="Graveyard sections"
          className="grid grid-cols-2 rounded-xl border border-stone-dark/80 bg-background/70 p-1 sm:inline-flex"
        >
          <Link
            href={graveyardHref}
            aria-current={section === "graveyard" ? "page" : undefined}
            className={`rounded-lg px-3 py-1.5 text-center font-heading text-xs font-semibold tracking-wide transition-colors sm:px-3.5 sm:text-sm ${
              section === "graveyard"
                ? "bg-moon text-background shadow-sm"
                : "text-stone hover:text-foreground"
            }`}
          >
            Graveyard ({totalBuried})
          </Link>
          <Link
            href={statsHref}
            aria-current={section === "stats" ? "page" : undefined}
            className={`rounded-lg px-3 py-1.5 text-center font-heading text-xs font-semibold tracking-wide transition-colors sm:px-3.5 sm:text-sm ${
              section === "stats"
                ? "bg-moon text-background shadow-sm"
                : "text-stone hover:text-foreground"
            }`}
          >
            Stats
          </Link>
        </nav>

        {/* Right controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end sm:gap-2.5">
          {section === "graveyard" && totalBuried > 0 && (
            <div ref={sortRef} className="relative flex items-center gap-2">
              <span className="font-heading text-[11px] tracking-[0.14em] text-stone uppercase sm:text-xs sm:tracking-[0.16em]">
                Sort:
              </span>
              <button
                type="button"
                onClick={() => setSortOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={sortOpen}
                aria-label="Sort buried repositories"
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 font-heading text-xs font-semibold tracking-wider transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moon sm:gap-2 sm:px-3.5 sm:text-sm ${
                  sortOpen
                    ? "border-moon/65 bg-background text-moon shadow-[0_0_18px_rgba(242,233,201,0.14)]"
                    : "border-stone-dark bg-background/85 text-foreground hover:border-moon/45 hover:text-moon"
                }`}
              >
                <span aria-hidden="true" className="text-[10px] text-moon/75">
                  ✦
                </span>
                <span>{currentSortLabel}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className={`h-4 w-4 text-moon/75 transition-transform duration-200 ${
                    sortOpen ? "rotate-180" : ""
                  }`}
                >
                  <path
                    d="M5.5 7.5L10 12L14.5 7.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <AnimatePresence>
                {sortOpen && (
                  <motion.ul
                    role="listbox"
                    aria-label="Sort order"
                    initial={{ opacity: 0, y: -6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 280, damping: 24 }}
                    className="absolute top-full left-0 z-30 mt-2 w-56 overflow-hidden rounded-xl border border-moon/35 bg-[#150f2c]/95 p-1.5 shadow-[0_18px_40px_rgba(7,4,18,0.82)] backdrop-blur-md sm:right-0 sm:left-auto"
                  >
                    {SORT_OPTIONS.map((option) => {
                      const active = option.value === sort;
                      return (
                        <li key={option.value} role="option" aria-selected={active}>
                          <button
                            type="button"
                            onClick={() => handleSortSelect(option.value)}
                            className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left transition-colors ${
                              active
                                ? "bg-moon/15 text-moon"
                                : "text-foreground/90 hover:bg-surface hover:text-moon"
                            }`}
                          >
                            <div>
                              <p className="font-heading text-xs font-semibold tracking-wider">
                                {option.label}
                              </p>
                              <p className="font-gothic-body text-xs text-stone">
                                {option.hint}
                              </p>
                            </div>
                            {active && (
                              <span
                                aria-hidden="true"
                                className="text-xs text-moss"
                              >
                                ✦
                              </span>
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          )}

          <ShareButton />
        </div>
      </div>

      {/* Language filter pills — swipeable single row on mobile, wrapping on tablet/desktop */}
      {section === "graveyard" && availableLanguages.length > 0 && (
        <div className="no-scrollbar -mx-1 flex flex-nowrap items-center gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          <span className="shrink-0 text-xs text-stone">Language:</span>
          <Link
            href={buildGraveyardHref(username, {
              section: "graveyard",
              sort,
              lang: null,
            })}
            aria-current={!lang ? "true" : undefined}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors sm:py-1 ${
              !lang
                ? "border-moss bg-moss/20 text-moon"
                : "border-stone-dark bg-surface/70 text-stone hover:border-stone hover:text-foreground"
            }`}
          >
            All ({totalBuried})
          </Link>

          {availableLanguages.map((language) => {
            const isActive =
              lang?.toLowerCase() === language.toLowerCase();
            return (
              <Link
                key={language}
                href={buildGraveyardHref(username, {
                  section: "graveyard",
                  sort,
                  lang: language,
                })}
                aria-current={isActive ? "true" : undefined}
                className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors sm:py-1 ${
                  isActive
                    ? "border-moss bg-moss/20 text-moon"
                    : "border-stone-dark bg-surface/70 text-stone hover:border-stone hover:text-foreground"
                }`}
              >
                {language}
              </Link>
            );
          })}

          {lang && (
            <span className="ml-auto shrink-0 text-xs text-stone">
              Showing {filteredCount} of {totalBuried}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
