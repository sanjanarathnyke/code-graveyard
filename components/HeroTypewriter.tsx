"use client";

import { useEffect, useState } from "react";

const LINE_ONE = "Where midnight prototypes rest beneath the violet moon.";
const LINE_TWO =
  "Just type any GitHub username — we've set the @ for you — or paste a GitHub profile or repo URL.";
const TOTAL_LENGTH = LINE_ONE.length + LINE_TWO.length;

type Phase = "typing" | "holding" | "erasing" | "resting";

export function HeroTypewriter() {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");

  useEffect(() => {
    let delay = 40;

    if (phase === "typing") {
      if (count >= TOTAL_LENGTH) {
        delay = 4200;
        const timer = window.setTimeout(() => setPhase("erasing"), delay);
        return () => window.clearTimeout(timer);
      }

      if (count === LINE_ONE.length) {
        delay = 420;
      } else {
        delay = count < LINE_ONE.length ? 42 : 28;
      }

      const timer = window.setTimeout(() => {
        setCount((prev) => prev + 1);
      }, delay);
      return () => window.clearTimeout(timer);
    }

    if (phase === "erasing") {
      if (count <= 0) {
        const timer = window.setTimeout(() => setPhase("typing"), 550);
        return () => window.clearTimeout(timer);
      }

      delay = count > LINE_ONE.length ? 12 : 18;
      const timer = window.setTimeout(() => {
        setCount((prev) => Math.max(0, prev - 1));
      }, delay);
      return () => window.clearTimeout(timer);
    }
  }, [count, phase]);

  const typedOne = LINE_ONE.slice(0, Math.min(count, LINE_ONE.length));
  const typedTwo =
    count > LINE_ONE.length ? LINE_TWO.slice(0, count - LINE_ONE.length) : "";
  const cursorOnFirst = count <= LINE_ONE.length;

  return (
    <div
      className="mt-4 flex w-full max-w-lg flex-col items-center"
      aria-label={`${LINE_ONE} ${LINE_TWO}`}
    >
      {/* Reserve vertical space so typing causes zero layout shift */}
      <p className="min-h-[3.5rem] font-heading text-lg font-semibold tracking-wide text-foreground sm:min-h-[3.75rem] sm:text-xl">
        <span>{typedOne}</span>
        {cursorOnFirst && (
          <span
            aria-hidden="true"
            className="animate-caret-blink ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[2px] bg-moon shadow-[0_0_8px_rgba(242,233,201,0.75)]"
          />
        )}
      </p>

      <p className="mt-2 min-h-[3rem] max-w-md font-sans text-sm font-normal leading-relaxed text-stone sm:min-h-[3.25rem] sm:text-base">
        <span>{typedTwo}</span>
        {!cursorOnFirst && (
          <span
            aria-hidden="true"
            className="animate-caret-blink ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] bg-moon shadow-[0_0_8px_rgba(242,233,201,0.75)]"
          />
        )}
      </p>
    </div>
  );
}
