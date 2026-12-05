import type { GitHubRepo, GitHubUser } from "./github";

export const MAX_DEAD_COMMITS = 5;
const MS_PER_DAY = 86_400_000;

export type GraveyardSection = "graveyard" | "stats";
export type GraveyardSort = "oldest" | "newest" | "stars";
export type RepoStatus = "dead" | "alive" | "fork";

export interface BuriedRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  archived: boolean;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  created_at: string;
  pushed_at: string;
  homepage: string | null;
  topics: string[];
  commitCount: number;
  bornYear: number;
  diedYear: number;
  lifespanDays: number;
  daysSinceLastPush: number;
  epitaph: string;
}

export interface LanguageCount {
  name: string;
  count: number;
}

export interface GraveyardStats {
  totalBuried: number;
  totalOwnedRepos: number;
  averageLifespanDays: number;
  topLanguage: string | null;
  languages: LanguageCount[];
  oldestBuried: {
    name: string;
    diedYear: number;
    pushed_at: string;
  } | null;
  mostStarredBuried: {
    name: string;
    stars: number;
  } | null;
}

export interface GraveyardQuery {
  section: GraveyardSection;
  sort: GraveyardSort;
  lang: string | null;
}

export interface GraveyardResult {
  user: GitHubUser;
  buried: BuriedRepo[];
  stats: GraveyardStats;
  appliedSort: GraveyardSort;
  appliedLang: string | null;
  availableLanguages: string[];
}

const EPITAPHS = [
  "Gone, but still in the git history.",
  "Swore commit #6 would ship next weekend.",
  "Resting peacefully after one glorious sprint.",
  "A brave idea that taught us something new.",
  "Paused indefinitely for a shinier side project.",
  "Too ambitious for one Friday night.",
  "Its README still believes in a v2.",
  "Quietly waiting for a heroic git commit.",
  "Built with excitement, retired with fond memories.",
  "Left a TODO comment and wandered into the mist.",
];

function getLastActivityIso(repo: GitHubRepo): string {
  return repo.pushed_at ?? repo.updated_at ?? repo.created_at;
}

function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

export function getEpitaph(repo: GitHubRepo, commitCount: number): string {
  if (repo.archived) {
    return "Officially laid to rest and archived with honors.";
  }
  if (commitCount === 0) {
    return "A pristine empty plot — big dreams, zero commits.";
  }
  if (commitCount === 1) {
    return "Initial commit... and then peaceful silence.";
  }
  if (repo.stargazers_count >= 50) {
    return "Beloved by many, peacefully retired to legend.";
  }
  const index = hashString(repo.full_name || repo.name) % EPITAPHS.length;
  return EPITAPHS[index];
}

export function isDeadRepo(
  repo: GitHubRepo,
  ownerUsername?: string
): boolean {
  if (repo.private) return false;
  if (repo.fork) return false;
  if (
    ownerUsername &&
    repo.owner?.login &&
    repo.owner.login.toLowerCase() !== ownerUsername.toLowerCase()
  ) {
    return false;
  }

  if (typeof repo.commit_count !== "number" || !Number.isFinite(repo.commit_count)) {
    return false;
  }

  return repo.commit_count <= MAX_DEAD_COMMITS;
}

export function getRepoStatus(repo: GitHubRepo): RepoStatus {
  if (repo.fork) return "fork";
  if (isDeadRepo(repo)) return "dead";
  return "alive";
}

export function toBuriedRepo(
  repo: GitHubRepo,
  nowMs: number = Date.now()
): BuriedRepo {
  const pushedIso = getLastActivityIso(repo);
  const createdMs = Date.parse(repo.created_at);
  const pushedMs = Date.parse(pushedIso);

  const safeCreatedMs = Number.isFinite(createdMs) ? createdMs : pushedMs;
  const safePushedMs = Number.isFinite(pushedMs) ? pushedMs : safeCreatedMs;

  const bornYear = new Date(safeCreatedMs).getUTCFullYear();
  const diedYear = new Date(safePushedMs).getUTCFullYear();
  const lifespanDays = Math.max(
    0,
    Math.round((safePushedMs - safeCreatedMs) / MS_PER_DAY)
  );
  const daysSinceLastPush = Math.max(
    0,
    Math.floor((nowMs - safePushedMs) / MS_PER_DAY)
  );
  const commitCount = repo.commit_count ?? 0;

  return {
    id: repo.id,
    name: repo.name,
    full_name: repo.full_name,
    html_url: repo.html_url,
    description: repo.description,
    archived: repo.archived,
    language: repo.language,
    stargazers_count: repo.stargazers_count,
    forks_count: repo.forks_count,
    open_issues_count: repo.open_issues_count,
    created_at: repo.created_at,
    pushed_at: pushedIso,
    homepage: repo.homepage,
    topics: repo.topics ?? [],
    commitCount,
    bornYear,
    diedYear,
    lifespanDays,
    daysSinceLastPush,
    epitaph: getEpitaph(repo, commitCount),
  };
}

export function normalizeSection(value?: string | null): GraveyardSection {
  if (value === "stats" || value === "graveyard") {
    return value;
  }
  return "graveyard";
}

export function normalizeSort(value?: string | null): GraveyardSort {
  if (value === "oldest" || value === "newest" || value === "stars") {
    return value;
  }
  return "newest";
}

export function normalizeLang(
  value: string | null | undefined,
  availableLanguages: string[]
): string | null {
  if (!value) return null;
  const trimmed = value.trim().toLowerCase();
  if (!trimmed) return null;
  const match = availableLanguages.find(
    (lang) => lang.toLowerCase() === trimmed
  );
  return match ?? null;
}

export function sortBuriedRepos(
  repos: BuriedRepo[],
  sort: GraveyardSort
): BuriedRepo[] {
  const copy = [...repos];

  copy.sort((a, b) => {
    const pushA = Date.parse(a.pushed_at);
    const pushB = Date.parse(b.pushed_at);

    if (sort === "oldest") {
      if (pushA !== pushB) return pushA - pushB;
      return a.name.localeCompare(b.name);
    }

    if (sort === "stars") {
      if (b.stargazers_count !== a.stargazers_count) {
        return b.stargazers_count - a.stargazers_count;
      }
      return pushB - pushA;
    }

    // default: "newest" (most recently pushed dead repo first)
    if (pushB !== pushA) return pushB - pushA;
    return a.name.localeCompare(b.name);
  });

  return copy;
}

export function computeStats(
  buried: BuriedRepo[],
  totalOwnedRepos: number
): GraveyardStats {
  const totalBuried = buried.length;

  if (totalBuried === 0) {
    return {
      totalBuried: 0,
      totalOwnedRepos,
      averageLifespanDays: 0,
      topLanguage: null,
      languages: [],
      oldestBuried: null,
      mostStarredBuried: null,
    };
  }

  let lifespanSum = 0;
  const langMap = new Map<string, number>();
  let oldest = buried[0];
  let mostStarred = buried[0];

  for (const repo of buried) {
    lifespanSum += repo.lifespanDays;

    if (repo.language) {
      langMap.set(repo.language, (langMap.get(repo.language) ?? 0) + 1);
    }

    if (Date.parse(repo.pushed_at) < Date.parse(oldest.pushed_at)) {
      oldest = repo;
    }

    if (repo.stargazers_count > mostStarred.stargazers_count) {
      mostStarred = repo;
    }
  }

  const languages: LanguageCount[] = Array.from(langMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => {
      if (b.count !== a.count) return b.count - a.count;
      return a.name.localeCompare(b.name);
    });

  return {
    totalBuried,
    totalOwnedRepos,
    averageLifespanDays: Math.round(lifespanSum / totalBuried),
    topLanguage: languages[0]?.name ?? null,
    languages,
    oldestBuried: {
      name: oldest.name,
      diedYear: oldest.diedYear,
      pushed_at: oldest.pushed_at,
    },
    mostStarredBuried:
      mostStarred.stargazers_count > 0
        ? {
            name: mostStarred.name,
            stars: mostStarred.stargazers_count,
          }
        : null,
  };
}

export function buildGraveyardData(
  user: GitHubUser,
  repos: GitHubRepo[],
  options: { sort?: string | null; lang?: string | null } = {},
  nowMs: number = Date.now()
): GraveyardResult {
  const ownedNonForks = repos.filter(
    (repo) =>
      !repo.private &&
      !repo.fork &&
      (!repo.owner?.login ||
        repo.owner.login.toLowerCase() === user.login.toLowerCase())
  );

  const allBuried = ownedNonForks
    .filter((repo) => isDeadRepo(repo, user.login))
    .map((repo) => toBuriedRepo(repo, nowMs));

  const stats = computeStats(allBuried, ownedNonForks.length);
  const availableLanguages = stats.languages.map((item) => item.name);

  const appliedSort = normalizeSort(options.sort);
  const appliedLang = normalizeLang(options.lang, availableLanguages);

  const filtered = appliedLang
    ? allBuried.filter(
        (repo) =>
          repo.language?.toLowerCase() === appliedLang.toLowerCase()
      )
    : allBuried;

  const buried = sortBuriedRepos(filtered, appliedSort);

  return {
    user,
    buried,
    stats,
    appliedSort,
    appliedLang,
    availableLanguages,
  };
}

export function formatLifespan(days: number): string {
  if (days <= 0) return "< 1 day";
  if (days === 1) return "1 day";
  if (days < 60) return `${days} days`;
  if (days < 365) {
    const months = Math.round(days / 30.4);
    return `${months} ${months === 1 ? "month" : "months"}`;
  }
  const years = (days / 365).toFixed(1).replace(/\.0$/, "");
  return `${years} ${years === "1" ? "year" : "years"}`;
}
