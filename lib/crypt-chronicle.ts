import type { GitHubRepo, GitHubRepoInsights } from "./github";

export interface CryptChronicle {
  aboutStatement: string;
  filesStatement: string;
  detectedStack: string[];
  fileGroups: { label: string; detail: string }[];
}

const DOMAIN_CLUES: { pattern: RegExp; label: string }[] = [
  { pattern: /\b(restaurant|dish|dishes|menu|food|meal|recipe)\b/i, label: "restaurant & food browsing" },
  { pattern: /\b(checkout|cart|order|orders|payment|billing|invoice)\b/i, label: "order & checkout workflows" },
  { pattern: /\b(login|logout|auth|register|registration|signup|signin|account)\b/i, label: "user authentication & accounts" },
  { pattern: /\b(product|shop|store|catalog|inventory|ecommerce)\b/i, label: "product catalog & commerce" },
  { pattern: /\b(admin|dashboard|panel|manage|analytics)\b/i, label: "admin dashboard controls" },
  { pattern: /\b(api|route|routes|controller|server|graphql|endpoint|response)\b/i, label: "backend API & response handling" },
  { pattern: /\b(classifier|model|train|predict|dataset|vision|gesture|palm|opencv|cnn|ml)\b/i, label: "machine learning & computer vision" },
  { pattern: /\b(doc|docs|guide|wiki|handbook|mdx)\b/i, label: "documentation & written guides" },
  { pattern: /\b(chat|message|socket|realtime|room)\b/i, label: "messaging & real-time chat" },
  { pattern: /\b(blog|post|article|cms)\b/i, label: "blogging & content publishing" },
  { pattern: /\b(inspect|inspection|scanner|check|checker|detect)\b/i, label: "automated inspection & detection" },
];

const EXTENSION_LABELS: Record<string, string> = {
  php: "PHP scripts",
  ts: "TypeScript modules",
  tsx: "React TypeScript components",
  js: "JavaScript files",
  jsx: "React components",
  py: "Python scripts",
  ipynb: "Jupyter notebooks",
  html: "HTML pages",
  css: "CSS stylesheets",
  scss: "SCSS stylesheets",
  md: "Markdown scrolls",
  mdx: "MDX documentation pages",
  json: "JSON configs",
  yml: "YAML configs",
  yaml: "YAML configs",
  sql: "SQL database schemas",
  java: "Java classes",
  cpp: "C++ source files",
  c: "C source files",
  go: "Go source files",
  rs: "Rust source files",
  sh: "Shell scripts",
  xml: "XML manifests",
};

function joinNatural(items: string[]): string {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

function getFileExtension(filename: string): string | null {
  const lower = filename.toLowerCase();
  if (lower.startsWith(".") && lower.indexOf(".", 1) === -1) return null;
  const dot = lower.lastIndexOf(".");
  if (dot <= 0 || dot === lower.length - 1) return null;
  return lower.slice(dot + 1);
}

function detectStack(repo: GitHubRepo, insights: GitHubRepoInsights): string[] {
  const names = new Set(insights.files.map((f) => f.name.toLowerCase()));
  const stack: string[] = [];

  if (
    names.has("next.config.js") ||
    names.has("next.config.mjs") ||
    names.has("next.config.ts")
  ) {
    stack.push("Next.js");
  }
  if (names.has("artisan") || (names.has("composer.json") && repo.name.toLowerCase().includes("laravel"))) {
    stack.push("Laravel");
  } else if (names.has("composer.json")) {
    stack.push("PHP / Composer");
  }
  if (names.has("package.json")) {
    stack.push("Node.js");
  }
  if (names.has("requirements.txt") || names.has("pyproject.toml")) {
    stack.push("Python");
  }
  if (names.has("dockerfile") || names.has("docker-compose.yml")) {
    stack.push("Docker");
  }
  if (names.has("cargo.toml")) {
    stack.push("Rust");
  }
  if (names.has("go.mod")) {
    stack.push("Go");
  }
  if (names.has("pom.xml") || names.has("build.gradle")) {
    stack.push("Java");
  }
  if (insights.files.some((f) => f.name.toLowerCase().endsWith(".ipynb"))) {
    stack.push("Jupyter Notebook");
  }

  for (const lang of insights.languages.slice(0, 3)) {
    if (!stack.some((s) => s.toLowerCase().includes(lang.name.toLowerCase()))) {
      stack.push(lang.name);
    }
  }

  if (stack.length === 0 && repo.language) {
    stack.push(repo.language);
  }

  return stack.slice(0, 4);
}

function detectDomainClues(repo: GitHubRepo, insights: GitHubRepoInsights): string[] {
  const corpus = [
    repo.name.replace(/[-_]+/g, " "),
    repo.description ?? "",
    (repo.topics ?? []).join(" "),
    insights.files.map((f) => f.name.replace(/[-_.]+/g, " ")).join(" "),
  ].join(" ");

  const clues: string[] = [];
  for (const clue of DOMAIN_CLUES) {
    if (clue.pattern.test(corpus)) {
      clues.push(clue.label);
    }
    if (clues.length >= 3) break;
  }
  return clues;
}

export function buildCryptChronicle(
  repo: GitHubRepo,
  insights: GitHubRepoInsights
): CryptChronicle {
  const detectedStack = detectStack(repo, insights);
  const clues = detectDomainClues(repo, insights);

  const primaryCraft =
    detectedStack.length > 0
      ? joinNatural(detectedStack.slice(0, 2))
      : "experimental code";

  // 1. Build "What this project is about" gothic statement
  let aboutStatement = "";

  if (repo.description?.trim()) {
    const cleanDesc = repo.description.trim().replace(/\.$/, "");
    aboutStatement = `Sealed inside this crypt is "${repo.name}" — ${cleanDesc}.`;
  } else if (insights.readmeSummary) {
    const cleanReadme = insights.readmeSummary.replace(/\.$/, "");
    aboutStatement = `According to the ancient README parchment found within, "${repo.name}" was summoned for: ${cleanReadme}.`;
  } else if (clues.length > 0) {
    aboutStatement = `Judging by the relics left behind, "${repo.name}" is a ${primaryCraft} creation built around ${joinNatural(clues)}.`;
  } else {
    aboutStatement = `"${repo.name}" rests here as a ${primaryCraft} prototype — an early spark frozen in time before it grew beyond the mist.`;
  }

  if (clues.length > 0 && (repo.description?.trim() || insights.readmeSummary)) {
    aboutStatement += ` Its buried structure points toward ${joinNatural(clues)}, forged with ${primaryCraft}.`;
  } else if (
    !aboutStatement.toLowerCase().includes(primaryCraft.toLowerCase()) &&
    detectedStack.length > 0
  ) {
    aboutStatement += ` It was forged primarily with ${primaryCraft}.`;
  }

  // 2. Analyze files & directories into readable statements (no raw clickable file list!)
  const dirs = insights.files.filter((f) => f.type === "dir");
  const regularFiles = insights.files.filter((f) => f.type !== "dir");

  const extCounts = new Map<string, number>();
  for (const file of regularFiles) {
    const ext = getFileExtension(file.name);
    if (ext) {
      extCounts.set(ext, (extCounts.get(ext) ?? 0) + 1);
    }
  }

  const sortedExts = Array.from(extCounts.entries()).sort((a, b) => b[1] - a[1]);
  const topExtPhrases = sortedExts.slice(0, 3).map(([ext, count]) => {
    const label = EXTENSION_LABELS[ext] ?? `.${ext} files`;
    return `${count} ${label}`;
  });

  const hasReadme = regularFiles.some((f) =>
    f.name.toLowerCase().startsWith("readme")
  );
  const hasLicense = regularFiles.some((f) =>
    f.name.toLowerCase().includes("license")
  );

  let filesStatement = "";
  if (insights.files.length === 0) {
    filesStatement =
      "No files or directories were ever sealed inside this coffin — only an untouched empty chamber remains.";
  } else {
    const countParts: string[] = [];
    if (regularFiles.length > 0) {
      countParts.push(
        `${regularFiles.length} root ${regularFiles.length === 1 ? "file" : "files"}`
      );
    }
    if (dirs.length > 0) {
      countParts.push(
        `${dirs.length} ${dirs.length === 1 ? "directory chamber" : "directory chambers"}`
      );
    }

    filesStatement = `Excavating the root vault reveals ${joinNatural(countParts)}`;
    if (topExtPhrases.length > 0) {
      filesStatement += `, led by ${joinNatural(topExtPhrases)}`;
    }
    filesStatement += ".";

    const notableNames = regularFiles
      .filter(
        (f) =>
          !f.name.startsWith(".") &&
          !f.name.toLowerCase().startsWith("license")
      )
      .slice(0, 4)
      .map((f) => f.name);

    if (notableNames.length > 0) {
      filesStatement += ` Key scrolls spotted inside include ${joinNatural(notableNames)}.`;
    }

    if (dirs.length > 0) {
      const dirNames = dirs
        .slice(0, 4)
        .map((d) => `${d.name}/`);
      filesStatement += ` Deeper paths branch into ${joinNatural(dirNames)}.`;
    }

    if (hasReadme || hasLicense) {
      const extras = [
        hasReadme ? "a README scroll" : null,
        hasLicense ? "a license pact" : null,
      ].filter(Boolean) as string[];
      filesStatement += ` The tomb also preserves ${joinNatural(extras)}.`;
    }
  }

  // 3. Structured non-clickable summary tablets
  const fileGroups: { label: string; detail: string }[] = [];

  if (detectedStack.length > 0) {
    fileGroups.push({
      label: "Forbidden Stack",
      detail: detectedStack.join(" · "),
    });
  }

  if (topExtPhrases.length > 0) {
    fileGroups.push({
      label: "Relic Types Used",
      detail: topExtPhrases.join(" · "),
    });
  }

  if (dirs.length > 0) {
    fileGroups.push({
      label: "Inner Chambers",
      detail: dirs
        .slice(0, 5)
        .map((d) => `${d.name}/`)
        .join(", "),
    });
  } else if (clues.length > 0) {
    fileGroups.push({
      label: "Spotted Purpose",
      detail: clues.join(" · "),
    });
  }

  return {
    aboutStatement,
    filesStatement,
    detectedStack,
    fileGroups,
  };
}
