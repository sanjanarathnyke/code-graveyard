import Link from "next/link";
import { SearchForm } from "./SearchForm";

interface GraveyardStateCardProps {
  icon: string;
  title: string;
  description: string;
  hint?: string;
  showSearch?: boolean;
  actionHref?: string;
  actionLabel?: string;
  externalHref?: string;
  externalLabel?: string;
}

export function GraveyardStateCard({
  icon,
  title,
  description,
  hint,
  showSearch = false,
  actionHref,
  actionLabel,
  externalHref,
  externalLabel,
}: GraveyardStateCardProps) {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center rounded-2xl border border-stone-dark bg-surface/90 px-6 py-10 text-center shadow-xl backdrop-blur-sm sm:px-10 sm:py-12">
      <div
        aria-hidden="true"
        className="flex h-16 w-16 items-center justify-center rounded-full border border-stone-dark bg-background/80 text-3xl shadow-inner"
      >
        {icon}
      </div>

      <h1 className="mt-5 font-heading text-2xl font-bold text-moon sm:text-3xl">
        {title}
      </h1>

      <p className="mt-3 max-w-md text-sm leading-relaxed text-foreground/90 sm:text-base">
        {description}
      </p>

      {hint && <p className="mt-2 text-xs text-stone">{hint}</p>}

      {showSearch && (
        <div className="mt-6 w-full">
          <SearchForm />
        </div>
      )}

      {(actionHref || externalHref) && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {actionHref && actionLabel && (
            <Link
              href={actionHref}
              className="rounded-lg bg-moss px-4 py-2 font-heading text-sm font-semibold text-background transition-colors hover:bg-moss/90"
            >
              {actionLabel}
            </Link>
          )}
          {externalHref && externalLabel && (
            <a
              href={externalHref}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-stone-dark bg-background/70 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-moon/50 hover:text-moon"
            >
              {externalLabel}
            </a>
          )}
        </div>
      )}
    </div>
  );
}
