"use client";

import { useEffect, useState } from "react";

const WHISPERS = [
  {
    sigil: "⛧",
    text: "Every forgotten repo still dreams of one last commit...",
  },
  {
    sigil: "✦",
    text: "Here rest the midnight sparks we swore would ship by dawn...",
  },
  {
    sigil: "🌙",
    text: "Walk softly beneath the violet moon of abandoned code...",
  },
  {
    sigil: "⛧",
    text: "One heroic git push can awaken any sleeping spirit...",
  },
  {
    sigil: "✦",
    text: "Born on a Friday night, sealed in the crypt by Monday...",
  },
  {
    sigil: "🌙",
    text: "Left a single TODO comment and vanished into the mist...",
  },
];

export function GothicHeaderCarousel() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let swapTimer: number | null = null;
    const interval = window.setInterval(() => {
      setVisible(false);
      swapTimer = window.setTimeout(() => {
        setIndex((prev) => (prev + 1) % WHISPERS.length);
        setVisible(true);
      }, 360);
    }, 4000);

    return () => {
      window.clearInterval(interval);
      if (swapTimer !== null) {
        window.clearTimeout(swapTimer);
      }
    };
  }, []);

  const current = WHISPERS[index];

  return (
    <div
      aria-live="off"
      className="relative flex w-full max-w-md items-center justify-between gap-3 overflow-hidden rounded-full border border-purple-500/35 bg-surface/80 px-4 py-2 shadow-[0_0_24px_rgba(168,85,247,0.14)] backdrop-blur-md"
    >
      {/* Subtle violet moonlit top hairline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-purple-400/60 to-transparent"
      />

      {/* Animated whisper slide */}
      <div
        className={`flex min-w-0 flex-1 items-center gap-2.5 transition-all duration-300 ease-out ${
          visible
            ? "translate-y-0 opacity-100"
            : "-translate-y-2 opacity-0"
        }`}
      >
        <span
          aria-hidden="true"
          className="shrink-0 text-xs text-purple-300 drop-shadow-[0_0_8px_rgba(192,132,252,0.65)]"
        >
          {current.sigil}
        </span>
        <p className="truncate font-gothic-body text-sm font-medium italic tracking-wide text-moon/90 sm:text-base">
          {current.text}
        </p>
      </div>

      {/* Carousel progress runes */}
      <div
        aria-hidden="true"
        className="hidden shrink-0 items-center gap-1 sm:flex"
      >
        {WHISPERS.map((_, i) => (
          <span
            key={i}
            className={`h-1 rounded-full transition-all duration-300 ${
              i === index
                ? "w-3.5 bg-purple-400 shadow-[0_0_6px_rgba(192,132,252,0.8)]"
                : "w-1 bg-stone-dark"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
