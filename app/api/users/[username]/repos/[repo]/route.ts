import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { getGitHubRepo, GitHubError } from "@/lib/github";
import { getRepoStatus } from "@/lib/graveyard";

export async function GET(
  _request: NextRequest,
  context: RouteContext<"/api/users/[username]/repos/[repo]">
) {
  const { username, repo: repoName } = await context.params;

  try {
    const repo = await getGitHubRepo(username, repoName);
    const status = getRepoStatus(repo);

    return NextResponse.json({
      repo,
      status,
    });
  } catch (err) {
    if (err instanceof GitHubError) {
      return NextResponse.json(
        { error: err.message },
        { status: err.status }
      );
    }

    return NextResponse.json(
      { error: "Something went wrong while fetching repository details." },
      { status: 502 }
    );
  }
}
