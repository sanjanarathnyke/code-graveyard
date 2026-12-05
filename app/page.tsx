import { SearchForm } from "@/components/SearchForm";

export default function HomePage() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center px-4 py-16 text-center sm:px-6 sm:py-24">
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-stone-dark bg-surface/80 px-4 py-1.5 text-xs font-medium tracking-wider text-moon/90 shadow-sm backdrop-blur-sm">
          <span aria-hidden="true">🌙</span>
          <span>Public repos quiet for 365+ days</span>
        </span>

        <h1 className="mt-6 font-logo text-6xl tracking-wide text-moon drop-shadow-[0_4px_24px_rgba(242,233,201,0.18)] sm:text-7xl md:text-8xl">
          Code Graveyard
        </h1>

        <p className="mt-4 max-w-lg font-heading text-lg text-foreground sm:text-xl">
          Here lie the side projects we swore we&apos;d ship next weekend.
        </p>

        <p className="mt-2 max-w-md text-sm text-stone sm:text-base">
          Paste any GitHub username, <code className="text-moon/90">@handle</code>,
          profile URL, or repo URL to walk through the tombstones.
        </p>

        <div className="mt-8 flex w-full justify-center">
          <SearchForm showExamples />
        </div>

        {/* Gentle playful footer note */}
        <div className="mt-14 grid w-full max-w-xl grid-cols-1 gap-3 text-left sm:grid-cols-3">
          <div className="rounded-xl border border-stone-dark/70 bg-surface/65 p-4 backdrop-blur-sm">
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-moon">
              365-Day Rule
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-stone">
              Public, owned, non-fork repos with no push in over a year get a
              headstone.
            </p>
          </div>
          <div className="rounded-xl border border-stone-dark/70 bg-surface/65 p-4 backdrop-blur-sm">
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-moon">
              Shareable Plots
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-stone">
              Sort by newest, oldest, or stars, filter by language, and share
              the link.
            </p>
          </div>
          <div className="rounded-xl border border-stone-dark/70 bg-surface/65 p-4 backdrop-blur-sm">
            <p className="font-heading text-xs font-semibold uppercase tracking-widest text-moss">
              Ready to Revive?
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-stone">
              Every project is fondly remembered — and one git push away from
              resurrection.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
