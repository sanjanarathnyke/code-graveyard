import Link from "next/link";
import { SearchForm } from "./SearchForm";

interface SiteHeaderProps {
  showSearch?: boolean;
  initialSearch?: string;
}

export function SiteHeader({
  showSearch = true,
  initialSearch = "",
}: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-stone-dark/70 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:pr-48">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 self-start pr-36 font-logo text-2xl tracking-wide text-moon transition-opacity hover:opacity-95 sm:pr-0 sm:text-3xl"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 28 34"
            fill="none"
            className="h-7 w-6 shrink-0 text-moon/90 transition-transform group-hover:-rotate-3"
          >
            <path
              d="M4 31V13C4 7.5 8.5 3 14 3C19.5 3 24 7.5 24 13V31H4Z"
              stroke="currentColor"
              strokeWidth="1.8"
              fill="#151b23"
            />
            <path
              d="M14 9V19M10.5 12.5H17.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M2 31.5H26"
              stroke="#7ba05b"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
          <span>Code Graveyard</span>
        </Link>

        {showSearch && <SearchForm compact initialValue={initialSearch} />}
      </div>
    </header>
  );
}
