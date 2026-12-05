export type GitHubErrorCode =
  | "BAD_REQUEST"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "UPSTREAM_ERROR";

export class GitHubError extends Error {
  readonly code: GitHubErrorCode;
  readonly status: 400 | 404 | 429 | 502;
  readonly resetAt?: number;

  constructor(
    code: GitHubErrorCode,
    status: 400 | 404 | 429 | 502,
    message: string,
    resetAt?: number
  ) {
    super(message);
    this.name = "GitHubError";
    this.code = code;
    this.status = status;
    this.resetAt = resetAt;
  }
}

export interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GitHubRepoOwner {
  login: string;
  avatar_url: string;
  html_url: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  private?: boolean;
  archived: boolean;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  created_at: string;
  updated_at: string;
  pushed_at: string | null;
  homepage: string | null;
  topics?: string[];
  license: { name: string; spdx_id: string | null } | null;
  default_branch: string;
  owner: GitHubRepoOwner;
}

const GITHUB_API_BASE = "https://api.github.com";
const MAX_REPO_PAGES = 3;
const REPOS_PER_PAGE = 100;
const REVALIDATE_SECONDS = 3600;

const USERNAME_REGEX =
  /^(?!.*--)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;
const REPO_NAME_REGEX = /^[a-zA-Z0-9._-]{1,100}$/;

export function isValidGitHubUsername(value: string): boolean {
  return USERNAME_REGEX.test(value);
}

export function isValidGitHubRepoName(value: string): boolean {
  if (!REPO_NAME_REGEX.test(value)) return false;
  if (value === "." || value === "..") return false;
  return true;
}

function getGitHubHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "code-graveyard",
  };

  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

function parseResetHeader(headers: Headers): number | undefined {
  const raw = headers.get("x-ratelimit-reset");
  if (!raw) return undefined;
  const parsed = Number.parseInt(raw, 10);
  return Number.isFinite(parsed) ? parsed * 1000 : undefined;
}

async function githubFetch<T>(path: string, notFoundMessage: string): Promise<T> {
  const url = `${GITHUB_API_BASE}${path}`;

  let res: Response;
  try {
    res = await fetch(url, {
      headers: getGitHubHeaders(),
      next: { revalidate: REVALIDATE_SECONDS },
    });
  } catch {
    throw new GitHubError(
      "UPSTREAM_ERROR",
      502,
      "Could not reach GitHub right now. Please try again in a moment."
    );
  }

  if (res.ok) {
    try {
      return (await res.json()) as T;
    } catch {
      throw new GitHubError(
        "UPSTREAM_ERROR",
        502,
        "Received an unexpected response from GitHub."
      );
    }
  }

  const remaining = res.headers.get("x-ratelimit-remaining");
  const resetAt = parseResetHeader(res.headers);

  if (res.status === 429 || (res.status === 403 && remaining === "0")) {
    throw new GitHubError(
      "RATE_LIMITED",
      429,
      "GitHub API rate limit reached. Give the spirits a little rest and try again soon.",
      resetAt
    );
  }

  if (res.status === 403) {
    let bodyMessage = "";
    try {
      const data = (await res.json()) as { message?: string };
      bodyMessage = data.message?.toLowerCase() ?? "";
    } catch {
      // ignore body parse failure
    }
    if (bodyMessage.includes("rate limit") || bodyMessage.includes("secondary")) {
      throw new GitHubError(
        "RATE_LIMITED",
        429,
        "GitHub API rate limit reached. Give the spirits a little rest and try again soon.",
        resetAt
      );
    }
  }

  if (res.status === 404) {
    throw new GitHubError("NOT_FOUND", 404, notFoundMessage);
  }

  throw new GitHubError(
    "UPSTREAM_ERROR",
    502,
    `GitHub returned an unexpected status (${res.status}).`
  );
}

export async function getGitHubUser(username: string): Promise<GitHubUser> {
  const trimmed = username.trim();
  if (!isValidGitHubUsername(trimmed)) {
    throw new GitHubError(
      "BAD_REQUEST",
      400,
      `"${username}" is not a valid GitHub username.`
    );
  }

  return githubFetch<GitHubUser>(
    `/users/${encodeURIComponent(trimmed)}`,
    `No GitHub developer found for "@${trimmed}".`
  );
}

export async function getGitHubUserRepos(
  username: string
): Promise<GitHubRepo[]> {
  const trimmed = username.trim();
  if (!isValidGitHubUsername(trimmed)) {
    throw new GitHubError(
      "BAD_REQUEST",
      400,
      `"${username}" is not a valid GitHub username.`
    );
  }

  const allRepos: GitHubRepo[] = [];

  for (let page = 1; page <= MAX_REPO_PAGES; page++) {
    const batch = await githubFetch<GitHubRepo[]>(
      `/users/${encodeURIComponent(trimmed)}/repos?type=owner&per_page=${REPOS_PER_PAGE}&page=${page}`,
      `No repositories found for "@${trimmed}".`
    );

    allRepos.push(...batch);

    if (batch.length < REPOS_PER_PAGE) {
      break;
    }
  }

  return allRepos;
}

export async function getGitHubRepo(
  owner: string,
  repo: string
): Promise<GitHubRepo> {
  const cleanOwner = owner.trim();
  const cleanRepo = repo.trim();

  if (!isValidGitHubUsername(cleanOwner)) {
    throw new GitHubError(
      "BAD_REQUEST",
      400,
      `"${owner}" is not a valid GitHub username.`
    );
  }

  if (!isValidGitHubRepoName(cleanRepo)) {
    throw new GitHubError(
      "BAD_REQUEST",
      400,
      `"${repo}" is not a valid GitHub repository name.`
    );
  }

  return githubFetch<GitHubRepo>(
    `/repos/${encodeURIComponent(cleanOwner)}/${encodeURIComponent(cleanRepo)}`,
    `Could not find public repository "${cleanOwner}/${cleanRepo}".`
  );
}
