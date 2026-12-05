import { isValidGitHubRepoName, isValidGitHubUsername } from "./github";

export type ParseInputResult =
  | {
      ok: true;
      kind: "user";
      username: string;
      route: string;
    }
  | {
      ok: true;
      kind: "repo";
      username: string;
      repo: string;
      route: string;
    }
  | {
      ok: false;
      error: string;
    };

const GITHUB_HOSTS = new Set(["github.com", "www.github.com"]);

function parseGitHubUrl(rawUrl: string): ParseInputResult {
  let url: URL;
  try {
    url = new URL(rawUrl);
  } catch {
    return {
      ok: false,
      error: "That does not look like a valid GitHub URL or username.",
    };
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return {
      ok: false,
      error: "Please enter a github.com URL or a GitHub username.",
    };
  }

  if (!GITHUB_HOSTS.has(url.hostname.toLowerCase())) {
    return {
      ok: false,
      error: "Only github.com links are supported right now.",
    };
  }

  const segments = url.pathname
    .split("/")
    .map((s) => s.trim())
    .filter(Boolean);

  if (segments.length === 0) {
    return {
      ok: false,
      error: "Include a GitHub username in the URL (e.g. github.com/octocat).",
    };
  }

  if (segments.length > 2) {
    return {
      ok: false,
      error:
        "Paste a GitHub profile URL (github.com/user) or repo URL (github.com/user/repo).",
    };
  }

  const username = decodeSafe(segments[0]).replace(/^@/, "");
  if (!isValidGitHubUsername(username)) {
    return {
      ok: false,
      error: `"${username}" is not a valid GitHub username.`,
    };
  }

  if (segments.length === 1) {
    return {
      ok: true,
      kind: "user",
      username,
      route: `/@${username}`,
    };
  }

  const rawRepo = decodeSafe(segments[1]);
  const repo = rawRepo.endsWith(".git") ? rawRepo.slice(0, -4) : rawRepo;

  if (!isValidGitHubRepoName(repo)) {
    return {
      ok: false,
      error: `"${repo}" is not a valid GitHub repository name.`,
    };
  }

  return {
    ok: true,
    kind: "repo",
    username,
    repo,
    route: `/@${username}/public/${repo}`,
  };
}

function decodeSafe(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export function parseInput(raw: string): ParseInputResult {
  const trimmed = raw.trim();

  if (!trimmed) {
    return {
      ok: false,
      error: "Enter a GitHub username, @handle, profile URL, or repo URL.",
    };
  }

  // Handle full URLs (http:// or https://) or other schemes like ftp://
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(trimmed)) {
    return parseGitHubUrl(trimmed);
  }

  // Handle bare domain inputs like github.com/john or gitlab.com/john
  if (
    trimmed.includes("/") ||
    /^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/|$)/.test(trimmed)
  ) {
    const normalized = trimmed.replace(/^\/+/, "");
    // Check if it looks like a domain (has a dot before the first slash)
    const firstPart = normalized.split("/")[0] ?? "";
    if (firstPart.includes(".")) {
      return parseGitHubUrl(`https://${normalized}`);
    }
    return {
      ok: false,
      error:
        "Enter a username (e.g. @octocat) or a full github.com/user/repo URL.",
    };
  }

  const username = trimmed.startsWith("@") ? trimmed.slice(1) : trimmed;

  if (!isValidGitHubUsername(username)) {
    return {
      ok: false,
      error: `"${trimmed}" is not a valid GitHub username.`,
    };
  }

  return {
    ok: true,
    kind: "user",
    username,
    route: `/@${username}`,
  };
}

export function decodeHandleParam(rawHandle: string): string | null {
  let decoded: string;
  try {
    decoded = decodeURIComponent(rawHandle);
  } catch {
    return null;
  }

  if (!decoded.startsWith("@")) {
    return null;
  }

  const username = decoded.slice(1);
  if (!username) {
    return null;
  }

  return username;
}
