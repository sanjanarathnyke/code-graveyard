"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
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

  function handleSortChange(nextSort: GraveyardSort) {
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
      {/* Top bar: Section tabs + Sort + Share */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-dark bg-surface/85 p-3 shadow-md backdrop-blur-sm">
        {/* Section switcher */}
        <nav
          aria-label="Graveyard sections"
          className="inline-flex rounded-xl border border-stone-dark/80 bg-background/70 p-1"
        >
          <Link
            href={graveyardHref}
            aria-current={section === "graveyard" ? "page" : undefined}
            className={`rounded-lg px-3.5 py-1.5 font-heading text-xs font-semibold tracking-wide transition-colors sm:text-sm ${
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
            className={`rounded-lg px-3.5 py-1.5 font-heading text-xs font-semibold tracking-wide transition-colors sm:text-sm ${
              section === "stats"
                ? "bg-moon text-background shadow-sm"
                : "text-stone hover:text-foreground"
            }`}
          >
            Stats
          </Link>
        </nav>

        {/* Right controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          {section === "graveyard" && totalBuried > 0 && (
            <label className="inline-flex items-center gap-2 text-xs text-stone sm:text-sm">
              <span>Sort:</span>
              <select
                value={sort}
                onChange={(e) =>
                  handleSortChange(e.target.value as GraveyardSort)
                }
                aria-label="Sort buried repositories"
                className="cursor-pointer rounded-lg border border-stone-dark bg-background/85 px-2.5 py-1.5 text-xs font-medium text-foreground focus:border-moon/60 focus:outline-none sm:text-sm"
              >
                <option value="newest">Recently buried</option>
                <option value="oldest">Oldest buried</option>
                <option value="stars">Most stars</option>
              </select>
            </label>
          )}

          <ShareButton />
        </div>
      </div>

      {/* Language filter pills (graveyard view only) */}
      {section === "graveyard" && availableLanguages.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-stone">Language:</span>
          <Link
            href={buildGraveyardHref(username, {
              section: "graveyard",
              sort,
              lang: null,
            })}
            aria-current={!lang ? "true" : undefined}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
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
                className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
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
            <span className="ml-auto text-xs text-stone">
              Showing {filteredCount} of {totalBuried}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
