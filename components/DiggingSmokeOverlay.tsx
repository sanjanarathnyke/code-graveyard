"use client";

import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

const emptySubscribe = () => () => {};

interface DiggingSmokeOverlayProps {
  active: boolean;
}

const EMBERS = [
  { left: "14%", delay: "0s", size: 4 },
  { left: "27%", delay: "0.35s", size: 3 },
  { left: "41%", delay: "0.15s", size: 4.5 },
  { left: "58%", delay: "0.5s", size: 3 },
  { left: "72%", delay: "0.25s", size: 4 },
  { left: "86%", delay: "0.65s", size: 3.5 },
];

export function DiggingSmokeOverlay({ active }: DiggingSmokeOverlayProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!isClient || !active) return null;

  return createPortal(
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#0c081c]/85 backdrop-blur-md transition-opacity duration-300"
    >
      {/* Deep ground-up twilight violet mist veil */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 95% 75% at 50% 85%, rgba(124, 58, 237, 0.42) 0%, rgba(27, 20, 54, 0.88) 55%, rgba(11, 7, 24, 0.96) 100%)",
        }}
      />

      {/* Rolling violet fog wave 1 (sweeping from left) */}
      <div
        className="crypt-fog-left absolute -bottom-24 -left-[20%] h-[72vh] w-[85vw] rounded-[50%] blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(168, 85, 247, 0.36) 0%, rgba(76, 29, 149, 0.25) 48%, transparent 74%)",
        }}
      />

      {/* Rolling violet fog wave 2 (sweeping from right) */}
      <div
        className="crypt-fog-right absolute -right-[20%] -bottom-20 h-[74vh] w-[88vw] rounded-[50%] blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(192, 132, 252, 0.3) 0%, rgba(59, 34, 114, 0.26) 50%, transparent 74%)",
        }}
      />

      {/* Billowing center moonlit-violet haze */}
      <div
        className="crypt-fog-center absolute -bottom-16 left-[10%] h-[68vh] w-[80vw] rounded-[50%] blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255, 241, 184, 0.18) 0%, rgba(168, 85, 247, 0.22) 42%, transparent 72%)",
        }}
      />

      {/* Upper eerie mist drift */}
      <div
        className="crypt-fog-right absolute top-[6%] -left-[10%] h-[46vh] w-[95vw] rounded-[50%] blur-3xl"
        style={{
          animationDelay: "0.4s",
          background:
            "radial-gradient(ellipse at center, rgba(139, 92, 246, 0.22) 0%, rgba(27, 20, 54, 0.14) 52%, transparent 74%)",
        }}
      />

      {/* Rising ghostly motes drifting upward through the fog */}
      {EMBERS.map((mote, index) => (
        <span
          key={index}
          className="crypt-ember absolute bottom-[12%] rounded-full bg-moon shadow-[0_0_12px_3px_rgba(242,233,201,0.65)]"
          style={{
            left: mote.left,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            animationDelay: mote.delay,
          }}
        />
      ))}

      {/* Borderless ghostly typography emerging straight from the fog */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <svg
          aria-hidden="true"
          viewBox="0 0 36 44"
          className="h-11 w-9 drop-shadow-[0_0_18px_rgba(242,233,201,0.45)] sm:h-12 sm:w-10"
        >
          <path
            d="M15 3 H23 V14 H33 V22 H23 V42 H15 V22 H5 V14 H15 Z"
            fill="#0b0f14"
            transform="translate(2, 2)"
          />
          <path
            d="M15 3 H23 V14 H33 V22 H23 V42 H15 V22 H5 V14 H15 Z"
            fill="#f2e9c9"
          />
        </svg>

        <p className="crypt-text-pulse mt-4 font-logo text-4xl tracking-[0.12em] text-moon sm:text-5xl">
          Opening the Crypt...
        </p>

        <p className="mt-2 font-gothic-body text-base tracking-[0.22em] text-stone uppercase sm:text-lg">
          Parting the midnight fog
        </p>
      </div>
    </div>,
    document.body
  );
}
