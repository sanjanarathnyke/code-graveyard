import { HeroTypewriter } from "@/components/HeroTypewriter";
import { SearchForm } from "@/components/SearchForm";

export default function HomePage() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-center px-4 pt-20 pb-12 text-center sm:px-6 sm:py-24">
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center">
        <h1 className="animate-logo-breathe font-logo text-5xl tracking-wide text-moon sm:text-7xl md:text-8xl">
          Code Graveyard
        </h1>

        {/* Gothic carved ornamental divider */}
        <div
          aria-hidden="true"
          className="mt-4 flex items-center gap-3 text-moon/45"
        >
          <span className="h-px w-14 bg-gradient-to-r from-transparent to-moon/45 sm:w-20" />
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-3.5 w-3.5 text-moon/70"
          >
            <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" />
          </svg>
          <span className="h-px w-14 bg-gradient-to-l from-transparent to-moon/45 sm:w-20" />
        </div>

        <HeroTypewriter />

        <div className="mt-7 flex w-full justify-center">
          <SearchForm showExamples />
        </div>

        {/* Gothic stone feature plaques */}
        <div className="mt-10 grid w-full max-w-2xl grid-cols-1 gap-3 text-left sm:mt-14 sm:grid-cols-3 sm:gap-3.5">
          <div className="group relative overflow-hidden rounded-xl border border-stone-dark/85 bg-surface/75 p-4 shadow-lg backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-moon/40">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-moon/35 to-transparent"
            />
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-moon">
              ✦ Early Prototypes
            </p>
            <p className="mt-1.5 font-gothic-body text-sm leading-relaxed text-stone">
              Public, owned, non-fork repos abandoned early earn a carved
              headstone.
            </p>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-stone-dark/85 bg-surface/75 p-4 shadow-lg backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-moon/40">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-moon/35 to-transparent"
            />
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-moon">
              ✦ Shareable Plots
            </p>
            <p className="mt-1.5 font-gothic-body text-sm leading-relaxed text-stone">
              Sort by newest, oldest, or stars, filter by language, and share
              the graveyard link.
            </p>
          </div>
          <div className="group relative overflow-hidden rounded-xl border border-stone-dark/85 bg-surface/75 p-4 shadow-lg backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-moss/55">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-moss/45 to-transparent"
            />
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-moss">
              ✦ Ready to Revive?
            </p>
            <p className="mt-1.5 font-gothic-body text-sm leading-relaxed text-stone">
              Every project is fondly remembered — and one git push away from
              resurrection.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
