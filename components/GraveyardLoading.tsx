export function GraveyardLoadingSkeleton() {
  return (
    <div className="mx-auto w-full max-w-7xl space-y-8 px-4 py-8 sm:px-6">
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

      {/* Stepped-shoulder tombstone silhouettes: 2 cols mobile, 3 tablet, 4 desktop */}
      <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div
            key={idx}
            className="flex min-h-[218px] animate-pulse items-end justify-center sm:min-h-[300px] md:min-h-[316px]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 240 280"
              preserveAspectRatio="none"
              className="h-full w-full opacity-75"
            >
              <path
                d="M116 10 C150 10 168 32 172 58 C192 62 212 70 214 84 L204 250 L28 250 L18 84 C20 70 40 62 60 58 C64 32 82 10 116 10 Z"
                fill="#241c44"
                stroke="#4c3d7a"
                strokeWidth="1.5"
              />
              <path
                d="M22 248 L212 248 L226 270 L10 270 Z"
                fill="#16102c"
                stroke="#4c3d7a"
                strokeWidth="1.5"
              />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RepoLoadingSkeleton() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 px-3 py-10 sm:px-6">
      <div className="h-5 w-44 animate-pulse rounded bg-stone-dark/60" />
      <div className="flex min-h-[560px] animate-pulse items-end justify-center">
        <svg
          aria-hidden="true"
          viewBox="0 0 600 680"
          preserveAspectRatio="none"
          className="h-[560px] w-full opacity-75"
        >
          <path
            d="M292 12 C386 12 428 56 436 112 C494 120 542 136 548 164 L530 620 L54 620 L36 164 C42 136 90 120 148 112 C156 56 198 12 292 12 Z"
            fill="#241c44"
            stroke="#4c3d7a"
            strokeWidth="2"
          />
          <path
            d="M42 616 L542 616 L572 664 L20 664 Z"
            fill="#16102c"
            stroke="#4c3d7a"
            strokeWidth="2"
          />
        </svg>
      </div>
    </div>
  );
}
