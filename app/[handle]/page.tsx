import { Suspense } from "react";
import type { Metadata } from "next";
import { io } from "next/cache";
import Image from "next/image";
import { notFound } from "next/navigation";
import { GraveyardControls } from "@/components/GraveyardControls";
import { GraveyardLoadingSkeleton } from "@/components/GraveyardLoading";
import { GraveyardStateCard } from "@/components/GraveyardStateCard";
import { SectionTransition } from "@/components/SectionTransition";
import { SiteHeader } from "@/components/SiteHeader";
import { StatsPanel } from "@/components/StatsPanel";
import { Tombstone } from "@/components/Tombstone";
import {
  getGitHubUser,
  getGitHubUserReposWithCommits,
  GitHubError,
  isValidGitHubUsername,
} from "@/lib/github";
import { buildGraveyardData, normalizeSection } from "@/lib/graveyard";
import { decodeHandleParam } from "@/lib/parse-input";

function pickFirst(
  value: string | string[] | undefined
): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function formatResetTime(resetAt?: number): string | undefined {
  if (!resetAt) return undefined;
  return `Quota resets around ${new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
    timeZone: "UTC",
  }).format(new Date(resetAt))}.`;
}

export async function generateMetadata(
  props: PageProps<"/[handle]">
): Promise<Metadata> {
  const { handle } = await props.params;
  const username = decodeHandleParam(handle);

  if (!username || !isValidGitHubUsername(username)) {
    return {
      title: "Graveyard Not Found",
      description: "Explore abandoned GitHub projects in Code Graveyard.",
    };
  }

  try {
    const user = await getGitHubUser(username);
    const displayName = user.name ? `${user.name} (@${user.login})` : `@${user.login}`;
    const title = `@${user.login}'s Graveyard`;
    const description = `Walk through ${displayName}'s abandoned public GitHub projects on Code Graveyard.`;

    return {
      title,
      description,
      openGraph: {
        title: `${title} | Code Graveyard`,
        description,
        type: "profile",
        images: [
          {
            url: user.avatar_url,
            width: 460,
            height: 460,
            alt: `${user.login}'s GitHub avatar`,
          },
        ],
      },
      twitter: {
        card: "summary",
        title: `${title} | Code Graveyard`,
        description,
        images: [user.avatar_url],
      },
    };
  } catch {
    const title = `@${username}'s Graveyard`;
    const description = `Walk through @${username}'s abandoned public GitHub projects on Code Graveyard.`;
    return {
      title,
      description,
      openGraph: {
        title: `${title} | Code Graveyard`,
        description,
      },
      twitter: {
        card: "summary",
        title: `${title} | Code Graveyard`,
        description,
      },
    };
  }
}

async function GraveyardContent({
  params,
  searchParams,
}: {
  params: Promise<{ handle: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const [{ handle }, query] = await Promise.all([params, searchParams]);
  const username = decodeHandleParam(handle);

  if (!username) {
    notFound();
  }

  const section = normalizeSection(pickFirst(query.section));
  const rawSort = pickFirst(query.sort);
  const rawLang = pickFirst(query.lang);

  let data;
  try {
    await io();
    const [user, repos] = await Promise.all([
      getGitHubUser(username),
      getGitHubUserReposWithCommits(username),
    ]);
    data = buildGraveyardData(user, repos, {
      sort: rawSort,
      lang: rawLang,
    });
  } catch (err) {
    if (err instanceof GitHubError) {
      if (err.code === "NOT_FOUND" || err.code === "BAD_REQUEST") {
        return (
          <div className="flex flex-1 items-center justify-center px-4 py-14 sm:px-6">
            <GraveyardStateCard
              icon="🪦"
              title="No Plot Found Here"
              description={err.message}
              hint="Double-check the spelling or try searching another GitHub username."
              showSearch
              actionHref="/"
              actionLabel="Back to Gates"
            />
          </div>
        );
      }

      if (err.code === "RATE_LIMITED") {
        return (
          <div className="flex flex-1 items-center justify-center px-4 py-14 sm:px-6">
            <GraveyardStateCard
              icon="⏳"
              title="The Spirits Are Resting"
              description={err.message}
              hint={
                formatResetTime(err.resetAt) ??
                "Configure a GITHUB_TOKEN environment variable for 5,000 requests/hour."
              }
              actionHref={`/@${encodeURIComponent(username)}`}
              actionLabel="Try Again"
            />
          </div>
        );
      }
    }

    return (
      <div className="flex flex-1 items-center justify-center px-4 py-14 sm:px-6">
        <GraveyardStateCard
          icon="🌫️"
          title="GitHub Is Shrouded in Fog"
          description="We couldn't fetch this graveyard from GitHub right now. Please try again in a moment."
          actionHref={`/@${encodeURIComponent(username)}`}
          actionLabel="Retry"
        />
      </div>
    );
  }

  const { user, buried, stats, appliedSort, appliedLang, availableLanguages } =
    data;
  const joinedYear = Number.isFinite(Date.parse(user.created_at))
    ? new Date(user.created_at).getUTCFullYear()
    : null;
  const keeperInscription =
    stats.totalBuried === 0
      ? "Keeper of an untroubled sanctuary — every creation here still breathes."
      : stats.topLanguage
        ? `Caretaker of midnight prototypes and weekend sparks — haunted mostly by ${stats.topLanguage}.`
        : "Caretaker of midnight prototypes, weekend sparks, and unfinished dreams.";

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-8 pb-20 sm:gap-8 sm:px-6 sm:py-10">
      {/* Developer gothic gate plaque card */}
      <section className="relative overflow-hidden rounded-2xl border border-moon/25 bg-surface/90 p-5 shadow-[0_16px_42px_rgba(0,0,0,0.6)] backdrop-blur-md sm:p-7">
        {/* Top moonlit hairline & subtle corner filigree */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-moon/55 to-transparent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 border-t border-l border-moon/35"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 right-2.5 h-3.5 w-3.5 border-t border-r border-moon/35"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b border-l border-moon/35"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 bottom-2.5 h-3.5 w-3.5 border-r border-b border-moon/35"
        />

        <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
          <div className="relative shrink-0">
            <Image
              src={user.avatar_url}
              alt={`${user.login}'s GitHub avatar`}
              width={88}
              height={88}
              className="h-20 w-20 rounded-full border-2 border-moon/55 bg-background object-cover shadow-[0_0_24px_rgba(242,233,201,0.2)] sm:h-22 sm:w-22"
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1 sm:justify-start">
              <h1 className="font-heading text-2xl font-bold tracking-wide text-moon drop-shadow-[0_2px_12px_rgba(242,233,201,0.16)] sm:text-3xl">
                {user.name
                  ? `${user.name}'s Graveyard`
                  : `@${user.login}'s Graveyard`}
              </h1>
              <a
                href={user.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-moss/35 bg-moss/10 px-2.5 py-0.5 font-gothic-body text-base font-semibold text-moss transition-colors hover:border-moon/45 hover:text-moon"
              >
                <span>@{user.login}</span>
                <span aria-hidden="true" className="text-xs">
                  ↗
                </span>
              </a>
            </div>

            <p className="mt-2 max-w-2xl font-heading text-xs tracking-wider leading-relaxed text-foreground/90 sm:text-sm">
              &ldquo;{keeperInscription}&rdquo;
            </p>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-[11px] tracking-wider uppercase sm:justify-start">
              {stats.totalBuried > 0 && (
                <span className="rounded-full border border-moon/25 bg-background/70 px-3 py-0.5 text-moon/90">
                  ✦ {stats.totalBuried}{" "}
                  {stats.totalBuried === 1 ? "Buried Soul" : "Buried Souls"}
                </span>
              )}
              {stats.topLanguage && (
                <span className="rounded-full border border-stone-dark bg-background/70 px-3 py-0.5 text-stone">
                  Favored Craft: {stats.topLanguage}
                </span>
              )}
              {joinedYear && (
                <span className="rounded-full border border-stone-dark bg-background/70 px-3 py-0.5 text-stone">
                  Keeper Since {joinedYear}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {stats.totalBuried === 0 ? (
        <GraveyardStateCard
          icon="🌱"
          title="Not a Single Tombstone in Sight!"
          description={`Every original public repository owned by @${user.login} has more than 5 commits — or they haven't left any early prototypes behind yet.`}
          hint="Only public, owned, non-fork repos with 5 or fewer commits appear here."
          externalHref={user.html_url}
          externalLabel={`Visit @${user.login} on GitHub ↗`}
          showSearch
        />
      ) : (
        <>
          <GraveyardControls
            username={user.login}
            section={section}
            sort={appliedSort}
            lang={appliedLang}
            availableLanguages={availableLanguages}
            totalBuried={stats.totalBuried}
            filteredCount={buried.length}
          />

          <SectionTransition
            sectionKey={`${section}-${appliedSort}-${appliedLang ?? "all"}`}
          >
            {section === "stats" ? (
              <StatsPanel username={user.login} stats={stats} />
            ) : (
              <section aria-label="Buried repositories">
                <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
                  {buried.map((repo, index) => (
                    <Tombstone
                      key={repo.id}
                      username={user.login}
                      repo={repo}
                      index={index}
                    />
                  ))}
                </div>
              </section>
            )}
          </SectionTransition>
        </>
      )}
    </main>
  );
}

export default function HandleGraveyardPage(props: PageProps<"/[handle]">) {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <Suspense fallback={<GraveyardLoadingSkeleton />}>
        <GraveyardContent
          params={props.params}
          searchParams={props.searchParams}
        />
      </Suspense>
    </div>
  );
}
