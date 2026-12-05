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
  getGitHubUserRepos,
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
      getGitHubUserRepos(username),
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

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-8 pb-20 sm:gap-8 sm:px-6 sm:py-10">
      {/* Developer profile header */}
      <section className="flex flex-col items-center gap-5 rounded-2xl border border-stone-dark bg-surface/85 p-5 text-center shadow-lg backdrop-blur-sm sm:flex-row sm:p-6 sm:text-left">
        <Image
          src={user.avatar_url}
          alt={`${user.login}'s GitHub avatar`}
          width={84}
          height={84}
          className="h-20 w-20 shrink-0 rounded-full border-2 border-moon/45 bg-background object-cover shadow-md sm:h-21 sm:w-21"
        />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-center gap-x-2.5 gap-y-1 sm:justify-start">
            <h1 className="font-heading text-2xl font-bold text-moon sm:text-3xl">
              {user.name ? `${user.name}'s Graveyard` : `@${user.login}'s Graveyard`}
            </h1>
            <a
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-moss transition-colors hover:text-moon"
            >
              @{user.login} ↗
            </a>
          </div>

          {user.bio && (
            <p className="mt-1.5 max-w-2xl text-sm text-foreground/85">
              {user.bio}
            </p>
          )}

          <p className="mt-2 text-xs text-stone">
            {stats.totalBuried === 0
              ? `Checked ${stats.totalOwnedRepos} original public repos — zero abandoned!`
              : `${stats.totalBuried} ${stats.totalBuried === 1 ? "project" : "projects"} resting peacefully (quiet for 365+ days)`}
          </p>
        </div>
      </section>

      {stats.totalBuried === 0 ? (
        <GraveyardStateCard
          icon="🌱"
          title="Not a Single Tombstone in Sight!"
          description={`Every original public repository owned by @${user.login} has been pushed within the last year — or they haven't left any projects behind yet.`}
          hint="Only public, owned, non-fork repos untouched for 365+ days appear here."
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
                <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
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
