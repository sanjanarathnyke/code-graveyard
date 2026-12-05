export function GraveyardLoadingSkeleton() {
  return (
    <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      {/* Profile skeleton */}
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-stone-dark/70 bg-surface/70 p-6 sm:flex-row">
        <div className="h-20 w-20 animate-pulse rounded-full bg-stone-dark/70" />
        <div className="flex-1 space-y-2.5 text-center sm:text-left">
          <div className="mx-auto h-7 w-52 animate-pulse rounded-lg bg-stone-dark/70 sm:mx-0" />
          <div className="mx-auto h-4 w-72 max-w-full animate-pulse rounded bg-stone-dark/50 sm:mx-0" />
        </div>
      </div>

      {/* Controls skeleton */}
      <div className="h-14 w-full animate-pulse rounded-2xl border border-stone-dark/60 bg-surface/60" />

      {/* Tombstone grid skeleton: 2 cols mobile, 3 tablet, 4 desktop */}
      <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div key={idx} className="flex flex-col">
            <div className="flex h-56 animate-pulse flex-col items-center justify-between rounded-t-[44%] rounded-b-lg border border-stone-dark/70 bg-surface/75 px-4 pt-10 pb-6 sm:h-64">
              <div className="flex w-full flex-col items-center gap-2.5">
                <div className="h-3 w-12 rounded bg-stone-dark/70" />
                <div className="h-5 w-3/4 rounded bg-stone-dark/70" />
                <div className="h-3 w-20 rounded bg-stone-dark/50" />
              </div>
              <div className="h-5 w-20 rounded-full bg-stone-dark/60" />
            </div>
            <div className="mx-auto h-2.5 w-[94%] rounded-b-md bg-stone-dark/40" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function RepoLoadingSkeleton() {
  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-10 sm:px-6">
      <div className="h-5 w-44 animate-pulse rounded bg-stone-dark/60" />
      <div className="flex flex-col items-center rounded-t-[28%] rounded-b-2xl border border-stone-dark/70 bg-surface/80 px-6 pt-14 pb-10 sm:px-12">
        <div className="h-4 w-20 animate-pulse rounded bg-stone-dark/70" />
        <div className="mt-4 h-9 w-64 max-w-full animate-pulse rounded-lg bg-stone-dark/70" />
        <div className="mt-3 h-4 w-48 animate-pulse rounded bg-stone-dark/50" />
        <div className="mt-8 grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-16 animate-pulse rounded-xl bg-stone-dark/50"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
