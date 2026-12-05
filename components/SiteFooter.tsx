import Link from "next/link";
import { CopyrightYear } from "./CopyrightYear";

export function SiteFooter() {
  return (
    <footer className="relative z-10 mt-auto border-t border-stone-dark/70 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <p className="flex items-center gap-2 font-gothic-body text-sm text-stone">
          <span>
            © <CopyrightYear />
          </span>
          <span className="font-logo text-base tracking-wide text-moon/90">
            Code Graveyard
          </span>
        </p>

        <nav
          aria-label="Legal links"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 font-heading text-[11px] font-semibold tracking-[0.16em] uppercase"
        >
          <Link
            href="/privacy"
            className="text-stone transition-colors hover:text-moon"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="text-stone transition-colors hover:text-moon"
          >
            Terms of Use
          </Link>
        </nav>
      </div>
    </footer>
  );
}
