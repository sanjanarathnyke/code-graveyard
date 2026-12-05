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
    <header className="sticky top-0 z-20 border-b border-stone-dark/60 bg-background/75 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 self-start font-logo text-2xl tracking-wide text-moon transition-opacity hover:opacity-90 sm:text-3xl"
        >
          <span aria-hidden="true" className="text-xl text-moss">
            🪦
          </span>
          <span>Code Graveyard</span>
        </Link>

        {showSearch && <SearchForm compact initialValue={initialSearch} />}
      </div>
    </header>
  );
}
