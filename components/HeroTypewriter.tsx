"use client";

import { useEffect, useState } from "react";

const LINE_ONE = "Here lie the side projects we swore we'd ship next weekend.";
const LINE_TWO =
  "Just type any GitHub username — we've set the @ for you — or paste a GitHub profile or repo URL.";

export function HeroTypewriter() {
  const [count, setCount] = useState(0);
  const totalLength = LINE_ONE.length + LINE_TWO.length;

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      const id = window.setTimeout(() => setCount(totalLength), 0);
      return () => window.clearTimeout(id);
    }

    if (count >= totalLength) return;

    const isPauseBetweenLines = count === LINE_ONE.length;
    const delay = isPauseBetweenLines ? 360 : count < LINE_ONE.length ? 34 : 22;

    const timer = window.setTimeout(() => {
      setCount((prev) => Math.min(prev + 1, totalLength));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [count, totalLength]);

  const typedOne = LINE_ONE.slice(0, Math.min(count, LINE_ONE.length));
  const typedTwo =
    count > LINE_ONE.length ? LINE_TWO.slice(0, count - LINE_ONE.length) : "";
  const typingFirst = count <= LINE_ONE.length;
  const done = count >= totalLength;

  return (
    <div className="mt-4 flex w-full max-w-lg flex-col items-center">
      {/* Reserve vertical space so typing causes zero layout shift */}
      <p className="min-h-[3.5rem] font-heading text-lg tracking-wide text-foreground sm:min-h-[3.75rem] sm:text-xl">
        <span>{typedOne}</span>
        {typingFirst && (
          <span
            aria-hidden="true"
            className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[2px] animate-pulse bg-moon"
          />
        )}
      </p>

      <p className="mt-2 min-h-[2.75rem] max-w-md font-gothic-body text-base font-medium leading-relaxed text-stone sm:min-h-[3rem] sm:text-lg">
        <span>{typedTwo}</span>
        {!typingFirst && (
          <span
            aria-hidden="true"
            className={`ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] bg-moon/85 ${
              done ? "animate-pulse opacity-70" : "animate-pulse"
            }`}
          />
        )}
      </p>
    </div>
  );
}
