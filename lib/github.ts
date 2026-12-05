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
  size?: number;
  owner: GitHubRepoOwner;
  commit_count?: number;
}

export interface GitHubContentItem {
  name: string;
  path: string;
  type: "file" | "dir" | "symlink" | "submodule";
  size: number;
  html_url: string | null;
}

export interface GitHubCommitSummary {
  sha: string;
  message: string;
  date: string | null;
  author: string;
  html_url: string;
}

export interface GitHubRepoInsights {
  files: GitHubContentItem[];
  languages: { name: string; bytes: number; percent: number }[];
  recentCommits: GitHubCommitSummary[];
  readmeSummary: string | null;
}

const GITHUB_API_BASE = "https://api.github.com";
const MAX_REPO_PAGES = 3;
const REPOS_PER_PAGE = 100;
const REVALIDATE_SECONDS = 3600;
const COMMIT_FETCH_CONCURRENCY = 8;
const MAX_UNAUTH_COMMIT_CHECKS = 45;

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

async function throwIfRateLimitedOrError(
  res: Response,
  notFoundMessage: string
): Promise<never> {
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

  return throwIfRateLimitedOrError(res, notFoundMessage);
}

export async function getGitHubRepoCommitCount(
  owner: string,
  repo: string
): Promise<number> {
  const url = `${GITHUB_API_BASE}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/commits?per_page=1`;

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

  // GitHub returns 409 Conflict for empty repositories (0 commits)
  if (res.status === 409) {
    return 0;
  }

  if (res.ok) {
    const linkHeader = res.headers.get("link");
    if (linkHeader) {
      const lastMatch = linkHeader.match(
        /[?&]page=(\d+)[^>]*>;\s*rel="last"/i
      );
      if (lastMatch) {
        const parsed = Number.parseInt(lastMatch[1], 10);
        if (Number.isFinite(parsed)) {
          return parsed;
        }
      }
    }

    try {
      const commits = (await res.json()) as unknown;
      return Array.isArray(commits) ? commits.length : 0;
    } catch {
      return 0;
    }
  }

  return throwIfRateLimitedOrError(
    res,
    `Could not read commits for "${owner}/${repo}".`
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

export async function getGitHubUserReposWithCommits(
  username: string
): Promise<GitHubRepo[]> {
  const repos = await getGitHubUserRepos(username);
  const hasToken = Boolean(process.env.GITHUB_TOKEN?.trim());

  const ownedNonForks = repos.filter(
    (repo) =>
      !repo.private &&
      !repo.fork &&
      (!repo.owner?.login ||
        repo.owner.login.toLowerCase() === username.trim().toLowerCase())
  );

  const targets = hasToken
    ? ownedNonForks
    : ownedNonForks.slice(0, MAX_UNAUTH_COMMIT_CHECKS);

  const countMap = new Map<number, number>();
  let cursor = 0;

  async function worker() {
    while (cursor < targets.length) {
      const idx = cursor++;
      const repo = targets[idx];
      const ownerLogin = repo.owner?.login ?? username.trim();
      const count = await getGitHubRepoCommitCount(ownerLogin, repo.name);
      countMap.set(repo.id, count);
    }
  }

  const workerCount = Math.min(COMMIT_FETCH_CONCURRENCY, targets.length);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));

  return repos.map((repo) => {
    const commitCount = countMap.get(repo.id);
    return commitCount !== undefined
      ? { ...repo, commit_count: commitCount }
      : repo;
  });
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

export async function getGitHubRepoWithCommits(
  owner: string,
  repo: string
): Promise<GitHubRepo> {
  const repoData = await getGitHubRepo(owner, repo);
  if (repoData.fork) {
    return repoData;
  }

  const commitCount = await getGitHubRepoCommitCount(
    repoData.owner.login,
    repoData.name
  );
  return {
    ...repoData,
    commit_count: commitCount,
  };
}

async function safeGitHubOptionalFetch<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${GITHUB_API_BASE}${path}`, {
      headers: getGitHubHeaders(),
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

function extractReadmeSummary(base64Content?: string): string | null {
  if (!base64Content) return null;
  let decoded = "";
  try {
    decoded = Buffer.from(base64Content.replace(/\s+/g, ""), "base64").toString(
      "utf-8"
    );
  } catch {
    return null;
  }

  // Strip fenced code blocks, HTML tags, images, badges, and markdown headings
  const cleaned = decoded
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(
      (line) =>
        line.length > 0 &&
        !line.startsWith("#") &&
        !line.startsWith(">") &&
        !line.startsWith("|") &&
        !line.startsWith("---") &&
        !line.startsWith("===") &&
        !/^[-*+]\s*$/.test(line)
    )
    .map((line) => line.replace(/^[-*+]\s+/, "").replace(/[`*_~]/g, "").trim())
    .filter((line) => line.length >= 24);

  if (cleaned.length === 0) return null;

  const joined = cleaned.slice(0, 2).join(" ").replace(/\s+/g, " ").trim();
  if (joined.length <= 240) return joined;
  return `${joined.slice(0, 237).replace(/\s+\S*$/, "")}...`;
}

export async function getGitHubRepoInsights(
  owner: string,
  repo: string
): Promise<GitHubRepoInsights> {
  const encodedOwner = encodeURIComponent(owner.trim());
  const encodedRepo = encodeURIComponent(repo.trim());

  const [rawContents, rawLanguages, rawCommits, rawReadme] = await Promise.all([
    safeGitHubOptionalFetch<
      Array<{
        name: string;
        path: string;
        type: "file" | "dir" | "symlink" | "submodule";
        size: number;
        html_url: string | null;
      }>
    >(`/repos/${encodedOwner}/${encodedRepo}/contents`),
    safeGitHubOptionalFetch<Record<string, number>>(
      `/repos/${encodedOwner}/${encodedRepo}/languages`
    ),
    safeGitHubOptionalFetch<
      Array<{
        sha: string;
        html_url: string;
        commit: {
          message: string;
          author?: { name?: string; date?: string } | null;
        };
        author?: { login?: string } | null;
      }>
    >(`/repos/${encodedOwner}/${encodedRepo}/commits?per_page=5`),
    safeGitHubOptionalFetch<{ content?: string; encoding?: string }>(
      `/repos/${encodedOwner}/${encodedRepo}/readme`
    ),
  ]);

  const files: GitHubContentItem[] = Array.isArray(rawContents)
    ? rawContents
        .map((item) => ({
          name: item.name,
          path: item.path,
          type: item.type,
          size: item.size ?? 0,
          html_url: item.html_url ?? null,
        }))
        .sort((a, b) => {
          if (a.type === "dir" && b.type !== "dir") return -1;
          if (a.type !== "dir" && b.type === "dir") return 1;
          return a.name.localeCompare(b.name);
        })
        .slice(0, 40)
    : [];

  let languages: { name: string; bytes: number; percent: number }[] = [];
  if (rawLanguages && typeof rawLanguages === "object") {
    const entries = Object.entries(rawLanguages).filter(
      ([, bytes]) => typeof bytes === "number" && bytes > 0
    );
    const totalBytes = entries.reduce((sum, [, b]) => sum + b, 0);
    if (totalBytes > 0) {
      languages = entries
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6)
        .map(([name, bytes]) => ({
          name,
          bytes,
          percent: Math.max(1, Math.round((bytes / totalBytes) * 100)),
        }));
    }
  }

  const recentCommits: GitHubCommitSummary[] = Array.isArray(rawCommits)
    ? rawCommits.map((entry) => ({
        sha: entry.sha.slice(0, 7),
        message: (entry.commit?.message ?? "Silent commit").split("\n")[0],
        date: entry.commit?.author?.date ?? null,
        author:
          entry.author?.login ?? entry.commit?.author?.name ?? owner.trim(),
        html_url: entry.html_url,
      }))
    : [];

  const readmeSummary =
    rawReadme?.encoding === "base64"
      ? extractReadmeSummary(rawReadme.content)
      : null;

  return {
    files,
    languages,
    recentCommits,
    readmeSummary,
  };
}
