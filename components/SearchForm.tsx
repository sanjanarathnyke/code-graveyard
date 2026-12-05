"use client";

import { useEffect, useRef, useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { parseInput } from "@/lib/parse-input";
import { DiggingSmokeOverlay } from "./DiggingSmokeOverlay";

interface SearchFormProps {
  initialValue?: string;
  compact?: boolean;
  showExamples?: boolean;
}

const EXAMPLES = [
  { label: "@torvalds", value: "torvalds" },
  { label: "@gaearon", value: "gaearon" },
  { label: "@sindresorhus", value: "sindresorhus" },
];

function looksLikeUrl(input: string): boolean {
  const trimmed = input.trim().toLowerCase();
  return (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.includes("github.com") ||
    trimmed.includes("/")
  );
}

export function SearchForm({
  initialValue = "",
  compact = false,
  showExamples = false,
}: SearchFormProps) {
  const router = useRouter();
  const [value, setValue] = useState(() => initialValue.replace(/^@+/, ""));
  const [error, setError] = useState<string | null>(null);
  const [isDelaying, setIsDelaying] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [smokeLabel, setSmokeLabel] = useState("Unsealing the crypt...");
  const navTimerRef = useRef<number | null>(null);

  const submitting = isDelaying || isPending;
  const isUrlMode = looksLikeUrl(value);

  useEffect(() => {
    return () => {
      if (navTimerRef.current !== null) {
        window.clearTimeout(navTimerRef.current);
      }
    };
  }, []);

  function handleChange(raw: string) {
    // Prevent double @@ when @ prefix is already shown for usernames
    const nextValue = looksLikeUrl(raw) ? raw : raw.replace(/^@+/, "");
    setValue(nextValue);
    if (error) setError(null);
  }

  function submitQuery(rawInput: string) {
    const trimmed = rawInput.trim();
    const candidate = looksLikeUrl(trimmed)
      ? trimmed
      : trimmed
        ? `@${trimmed.replace(/^@+/, "")}`
        : "";

    const result = parseInput(candidate);
    if (!result.ok) {
      setError(result.error);
      return;
    }

    setError(null);
    setSmokeLabel(
      result.kind === "repo"
        ? `Unearthing ${result.repo}...`
        : `Unsealing @${result.username}'s crypt...`
    );
    setIsDelaying(true);

    if (navTimerRef.current !== null) {
      window.clearTimeout(navTimerRef.current);
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const smokeDelayMs = prefersReducedMotion ? 50 : 580;

    navTimerRef.current = window.setTimeout(() => {
      navTimerRef.current = null;
      startTransition(() => {
        router.push(result.route);
      });
      setIsDelaying(false);
    }, smokeDelayMs);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    submitQuery(value);
  }

  return (
    <div className={compact ? "w-full max-w-md" : "w-full max-w-xl"}>
      <DiggingSmokeOverlay active={submitting} label={smokeLabel} />

      <form onSubmit={handleSubmit} noValidate className="w-full">
        <label
          htmlFor={compact ? "header-search" : "graveyard-search"}
          className="sr-only"
        >
          GitHub username, profile URL, or repository URL
        </label>
        <div
          className={`group flex items-center gap-1.5 rounded-xl border bg-surface/90 p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all ${
            error
              ? "border-red-400/70"
              : "border-stone-dark/90 focus-within:border-moon/65 focus-within:shadow-[0_0_24px_rgba(242,233,201,0.12)]"
          }`}
        >
          {/* Built-in gothic @ prefix (auto-switches to link icon when pasting URLs) */}
          <span
            aria-hidden="true"
            className={`flex shrink-0 select-none items-center justify-center rounded-lg border border-stone-dark/75 bg-background/75 font-heading font-bold text-moon transition-colors ${
              compact
                ? "h-8 w-8 text-sm"
                : "h-10 w-10 text-base sm:text-lg"
            }`}
          >
            {isUrlMode ? (
              <svg
                viewBox="0 0 20 20"
                fill="none"
                className="h-4 w-4 text-moss"
              >
                <path
                  d="M8.5 11.5L11.5 8.5M7 13L5.6 14.4C4.5 15.5 2.7 15.5 1.6 14.4C0.5 13.3 0.5 11.5 1.6 10.4L4.2 7.8C5.3 6.7 7.1 6.7 8.2 7.8M13 7L14.4 5.6C15.5 4.5 17.3 4.5 18.4 5.6C19.5 6.7 19.5 8.5 18.4 9.6L15.8 12.2C14.7 13.3 12.9 13.3 11.8 12.2"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              "@"
            )}
          </span>

          <input
            id={compact ? "header-search" : "graveyard-search"}
            type="text"
            value={value}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Put the username"
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "search-error-msg" : undefined}
            className={`min-w-0 flex-1 bg-transparent font-gothic-body font-medium tracking-wide text-foreground placeholder:text-stone/70 focus:outline-none ${
              compact ? "px-2 py-1.5 text-base" : "px-2.5 py-2 text-lg sm:text-xl"
            }`}
          />

          <button
            type="submit"
            disabled={submitting}
            className={`relative shrink-0 cursor-pointer overflow-hidden rounded-lg border border-moon/20 bg-moss font-heading font-semibold tracking-wider text-background uppercase shadow-md transition-all hover:bg-moss/90 hover:shadow-[0_0_18px_rgba(123,160,91,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moon disabled:opacity-75 ${
              compact
                ? "px-3.5 py-1.5 text-xs sm:text-sm"
                : "px-5 py-2.5 text-xs sm:text-sm"
            }`}
          >
            {submitting ? "Digging..." : compact ? "Visit" : "Enter Graveyard"}
          </button>
        </div>

        {error && (
          <p
            id="search-error-msg"
            role="alert"
            className="mt-2 text-left text-xs text-red-300 sm:text-sm"
          >
            {error}
          </p>
        )}
      </form>

      {showExamples && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-stone sm:text-sm">
          <span>Try visiting:</span>
          {EXAMPLES.map((example) => (
            <button
              key={example.value}
              type="button"
              onClick={() => {
                setValue(example.value);
                submitQuery(example.value);
              }}
              className="cursor-pointer rounded-full border border-stone-dark/90 bg-surface/75 px-3 py-1 font-gothic-body text-sm font-medium tracking-wide text-moon/90 transition-all hover:-translate-y-0.5 hover:border-moon/55 hover:bg-surface hover:text-moon hover:shadow-[0_4px_14px_rgba(242,233,201,0.12)]"
            >
              {example.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
