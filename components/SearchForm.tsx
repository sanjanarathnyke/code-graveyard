"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { parseInput } from "@/lib/parse-input";

interface SearchFormProps {
  initialValue?: string;
  compact?: boolean;
  showExamples?: boolean;
}

const EXAMPLES = [
  { label: "@torvalds", value: "@torvalds" },
  { label: "@gaearon", value: "@gaearon" },
  { label: "@sindresorhus", value: "@sindresorhus" },
];

export function SearchForm({
  initialValue = "",
  compact = false,
  showExamples = false,
}: SearchFormProps) {
  const router = useRouter();
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function submitQuery(rawInput: string) {
    const result = parseInput(rawInput);
    if (!result.ok) {
      setError(result.error);
      return;
    }

    setError(null);
    setSubmitting(true);
    router.push(result.route);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    submitQuery(value);
  }

  return (
    <div className={compact ? "w-full max-w-md" : "w-full max-w-xl"}>
      <form onSubmit={handleSubmit} noValidate className="w-full">
        <label htmlFor={compact ? "header-search" : "graveyard-search"} className="sr-only">
          GitHub username, @handle, profile URL, or repository URL
        </label>
        <div
          className={`flex items-center gap-2 rounded-xl border bg-surface/90 p-1.5 shadow-lg backdrop-blur-sm transition-colors ${
            error
              ? "border-red-400/70"
              : "border-stone-dark focus-within:border-moon/60"
          }`}
        >
          <input
            id={compact ? "header-search" : "graveyard-search"}
            type="text"
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              if (error) setError(null);
            }}
            placeholder={
              compact
                ? "Enter @username or github.com/..."
                : "username, @handle, or github.com/user/repo"
            }
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "search-error-msg" : undefined}
            className={`min-w-0 flex-1 bg-transparent text-foreground placeholder:text-stone/75 focus:outline-none ${
              compact ? "px-3 py-1.5 text-sm" : "px-3.5 py-2.5 text-base"
            }`}
          />
          <button
            type="submit"
            disabled={submitting}
            className={`shrink-0 cursor-pointer rounded-lg bg-moss font-heading font-semibold tracking-wide text-background transition-all hover:bg-moss/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moon disabled:opacity-60 ${
              compact ? "px-3.5 py-1.5 text-xs sm:text-sm" : "px-5 py-2.5 text-sm sm:text-base"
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
              className="cursor-pointer rounded-full border border-stone-dark/90 bg-surface/70 px-3 py-1 text-moon/90 transition-colors hover:border-moon/50 hover:bg-surface hover:text-moon"
            >
              {example.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
