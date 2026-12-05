"use client";

import Link from "next/link";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16 sm:px-6">
      <div className="mx-auto flex w-full max-w-lg flex-col items-center rounded-2xl border border-stone-dark bg-surface/90 px-6 py-10 text-center shadow-xl">
        <span aria-hidden="true" className="text-4xl">
          ⚡
        </span>
        <h1 className="mt-4 font-heading text-2xl font-bold text-moon">
          Something Stirred in the Fog
        </h1>
        <p className="mt-3 text-sm text-stone">
          An unexpected error interrupted our stroll through the graveyard.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="cursor-pointer rounded-lg bg-moss px-4 py-2 font-heading text-sm font-semibold text-background transition-colors hover:bg-moss/90"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="rounded-lg border border-stone-dark bg-background/70 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-moon/50 hover:text-moon"
          >
            Back Home
          </Link>
        </div>
      </div>
    </main>
  );
}
