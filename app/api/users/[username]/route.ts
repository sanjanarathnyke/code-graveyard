import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import {
  getGitHubUser,
  getGitHubUserReposWithCommits,
  GitHubError,
} from "@/lib/github";
import { buildGraveyardData } from "@/lib/graveyard";

export async function GET(
  request: NextRequest,
  context: RouteContext<"/api/users/[username]">
) {
  const { username } = await context.params;
  const sort = request.nextUrl.searchParams.get("sort");
  const lang = request.nextUrl.searchParams.get("lang");

  try {
    const [user, repos] = await Promise.all([
      getGitHubUser(username),
      getGitHubUserReposWithCommits(username),
    ]);

    const { buried, stats } = buildGraveyardData(user, repos, { sort, lang });

    return NextResponse.json({
      user,
      buried,
      stats,
    });
  } catch (err) {
    if (err instanceof GitHubError) {
      return NextResponse.json(
        { error: err.message },
        { status: err.status }
      );
    }

    return NextResponse.json(
      { error: "Something went wrong while fetching graveyard data." },
      { status: 502 }
    );
  }
}
