import { Suspense } from "react";
import type { Metadata } from "next";
import { io } from "next/cache";
import { notFound } from "next/navigation";
import { RepoLoadingSkeleton } from "@/components/GraveyardLoading";
import { GraveyardStateCard } from "@/components/GraveyardStateCard";
import { RepoMemorial } from "@/components/RepoMemorial";
import { SiteHeader } from "@/components/SiteHeader";
import {
  getGitHubRepoInsights,
  getGitHubRepoWithCommits,
  GitHubError,
  isValidGitHubRepoName,
  isValidGitHubUsername,
} from "@/lib/github";
import { getRepoStatus, toBuriedRepo } from "@/lib/graveyard";
import { decodeHandleParam } from "@/lib/parse-input";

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
  props: PageProps<"/[handle]/public/[repo]">
): Promise<Metadata> {
  const { handle, repo } = await props.params;
  const username = decodeHandleParam(handle);

  if (
    !username ||
    !isValidGitHubUsername(username) ||
    !isValidGitHubRepoName(repo)
  ) {
    return {
      title: "Project Not Found",
      description: "Inspect a public GitHub project in Code Graveyard.",
    };
  }

  try {
    await io();
    const repoData = await getGitHubRepoWithCommits(username, repo);
    const status = getRepoStatus(repoData);
    const statusLine =
      status === "dead"
        ? `R.I.P. ${repoData.name} — resting in @${repoData.owner.login}'s Code Graveyard.`
        : status === "fork"
          ? `${repoData.name} is a forked repo by @${repoData.owner.login}.`
          : `${repoData.name} by @${repoData.owner.login} is still alive and kicking!`;
    const description = repoData.description
      ? `${statusLine} ${repoData.description}`
      : statusLine;

    return {
      title: `${repoData.name} — @${repoData.owner.login}`,
      description,
      openGraph: {
        title: `${repoData.name} — @${repoData.owner.login} | Code Graveyard`,
        description,
        type: "article",
        images: [
          {
            url: repoData.owner.avatar_url,
            width: 460,
            height: 460,
            alt: `${repoData.owner.login}'s GitHub avatar`,
          },
        ],
      },
      twitter: {
        card: "summary",
        title: `${repoData.name} — @${repoData.owner.login} | Code Graveyard`,
        description,
        images: [repoData.owner.avatar_url],
      },
    };
  } catch {
    return {
      title: `${repo} — @${username}`,
      description: `Inspect ${username}/${repo} on Code Graveyard.`,
    };
  }
}

async function RepoDetailContent({
  params,
}: {
  params: Promise<{ handle: string; repo: string }>;
}) {
  const { handle, repo: rawRepo } = await params;
  const username = decodeHandleParam(handle);

  if (!username) {
    notFound();
  }

  let repoName: string;
  try {
    repoName = decodeURIComponent(rawRepo);
  } catch {
    repoName = rawRepo;
  }

  let repoData;
  let insights;
  try {
    await io();
    repoData = await getGitHubRepoWithCommits(username, repoName);
    insights = await getGitHubRepoInsights(
      repoData.owner.login,
      repoData.name
    );
  } catch (err) {
    if (err instanceof GitHubError) {
      if (err.code === "NOT_FOUND" || err.code === "BAD_REQUEST") {
        return (
          <div className="flex flex-1 items-center justify-center px-4 py-14 sm:px-6">
            <GraveyardStateCard
              icon="🪦"
              title="Unmarked Grave"
              description={err.message}
              hint="Make sure the repository is public and spelled correctly."
              actionHref={`/@${encodeURIComponent(username)}`}
              actionLabel={`Visit @${username}'s Graveyard`}
              showSearch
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
              actionHref={`/@${encodeURIComponent(username)}/public/${encodeURIComponent(repoName)}`}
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
          description="We couldn't fetch this repository right now. Please try again in a moment."
          actionHref={`/@${encodeURIComponent(username)}/public/${encodeURIComponent(repoName)}`}
          actionLabel="Retry"
        />
      </div>
    );
  }

  const status = getRepoStatus(repoData);
  const buriedMeta = toBuriedRepo(repoData);

  return (
    <main className="flex-1 pb-16">
      <RepoMemorial
        username={repoData.owner.login}
        repo={repoData}
        status={status}
        buriedMeta={buriedMeta}
        insights={insights}
      />
    </main>
  );
}

export default function PublicRepoPage(
  props: PageProps<"/[handle]/public/[repo]">
) {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />
      <Suspense fallback={<RepoLoadingSkeleton />}>
        <RepoDetailContent params={props.params} />
      </Suspense>
    </div>
  );
}
