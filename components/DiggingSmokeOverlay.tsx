"use client";

import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

const emptySubscribe = () => () => {};

interface DiggingSmokeOverlayProps {
  active: boolean;
}

const EMBERS = [
  { left: "16%", delay: "0s", size: 4 },
  { left: "29%", delay: "0.35s", size: 3 },
  { left: "43%", delay: "0.15s", size: 4.5 },
  { left: "57%", delay: "0.5s", size: 3 },
  { left: "71%", delay: "0.25s", size: 4 },
  { left: "84%", delay: "0.65s", size: 3.5 },
];

/** Heavy gothic stone gate pillar topped with a carved stone orb */
function GatePillar({ side }: { side: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 80 460"
      preserveAspectRatio="none"
      className={`h-full w-8 shrink-0 sm:w-16 md:w-20 ${
        side === "right" ? "-scale-x-100" : ""
      }`}
    >
      <defs>
        <linearGradient id={`pillar-stone-${side}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#140e29" />
          <stop offset="68%" stopColor="#271f47" />
          <stop offset="100%" stopColor="#4c3f7c" />
        </linearGradient>
      </defs>
      {/* Stone orb finial */}
      <circle
        cx="40"
        cy="34"
        r="24"
        fill={`url(#pillar-stone-${side})`}
        stroke="#6b5b9e"
        strokeOpacity="0.45"
        strokeWidth="1.6"
      />
      {/* Neck & stepped capital */}
      <rect x="24" y="56" width="32" height="10" rx="2" fill="#1d1638" />
      <rect
        x="8"
        y="66"
        width="64"
        height="18"
        rx="2"
        fill={`url(#pillar-stone-${side})`}
        stroke="#7e6db8"
        strokeOpacity="0.4"
        strokeWidth="1.5"
      />
      <rect x="14" y="84" width="52" height="10" fill="#181230" />
      {/* Pillar main stone column */}
      <rect
        x="16"
        y="94"
        width="48"
        height="332"
        fill={`url(#pillar-stone-${side})`}
        stroke="#5a4b8c"
        strokeOpacity="0.35"
        strokeWidth="1.5"
      />
      {/* Subtle stone block mortar lines */}
      <line x1="16" y1="168" x2="64" y2="168" stroke="#0d081c" strokeWidth="2" />
      <line x1="16" y1="248" x2="64" y2="248" stroke="#0d081c" strokeWidth="2" />
      <line x1="16" y1="330" x2="64" y2="330" stroke="#0d081c" strokeWidth="2" />
      {/* Heavy base plinth */}
      <rect
        x="6"
        y="424"
        width="68"
        height="34"
        rx="2"
        fill="#140e29"
        stroke="#4c3f7c"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/** One half of the ornate wrought-iron cemetery double gate (mirrored for right door) */
function IronGateLeaf({ side }: { side: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 440"
      preserveAspectRatio="none"
      className={`h-full w-full drop-shadow-[0_12px_28px_rgba(6,3,16,0.85)] ${
        side === "right" ? "-scale-x-100" : ""
      }`}
    >
      {/* Outer wrought-iron door frame rising in a gothic arch toward the center seam (x=254) */}
      <path
        d="M8 432 V102 C78 96 168 62 254 22 V432 Z"
        fill="rgba(12, 8, 26, 0.24)"
        stroke="#0b0718"
        strokeWidth="10"
        strokeLinejoin="round"
      />
      <path
        d="M8 432 V102 C78 96 168 62 254 22 V432 Z"
        fill="none"
        stroke="#7f6eb8"
        strokeOpacity="0.55"
        strokeWidth="2"
      />

      {/* Secondary upper arch bar creating the scrolled filigree band */}
      <path
        d="M8 142 C82 136 170 104 254 68"
        fill="none"
        stroke="#0b0718"
        strokeWidth="8"
      />
      <path
        d="M8 142 C82 136 170 104 254 68"
        fill="none"
        stroke="#8d7cc7"
        strokeOpacity="0.48"
        strokeWidth="1.5"
      />

      {/* Ornate wrought-iron gothic S-scrolls inside the arch crown */}
      <g
        fill="none"
        stroke="#100a22"
        strokeWidth="5.5"
        strokeLinecap="round"
      >
        <path d="M26 122 C26 104 48 98 54 114 C58 124 46 132 38 124" />
        <path d="M74 114 C78 86 114 78 122 102 C126 116 106 124 98 112" />
        <path d="M138 96 C144 64 186 52 194 82 C198 98 176 106 168 92" />
        <path d="M206 72 C210 46 238 38 244 58 C247 68 232 76 225 66" />
      </g>
      <g
        fill="none"
        stroke="#9b8ad4"
        strokeOpacity="0.5"
        strokeWidth="1.5"
        strokeLinecap="round"
      >
        <path d="M26 122 C26 104 48 98 54 114 C58 124 46 132 38 124" />
        <path d="M74 114 C78 86 114 78 122 102 C126 116 106 124 98 112" />
        <path d="M138 96 C144 64 186 52 194 82 C198 98 176 106 168 92" />
        <path d="M206 72 C210 46 238 38 244 58 C247 68 232 76 225 66" />
      </g>

      {/* Vertical wrought-iron bars with subtle moonlit highlight */}
      {[38, 72, 106, 140, 174, 208, 238].map((x) => {
        const topY = Math.round(138 - (x / 254) * 70);
        return (
          <g key={x}>
            <line
              x1={x}
              y1={topY}
              x2={x}
              y2="428"
              stroke="#0b0718"
              strokeWidth="6.5"
            />
            <line
              x1={x + 1.5}
              y1={topY}
              x2={x + 1.5}
              y2="428"
              stroke="#7e6db8"
              strokeOpacity="0.4"
              strokeWidth="1.2"
            />
          </g>
        );
      })}

      {/* Mid & bottom decorative horizontal rails */}
      <line x1="8" y1="268" x2="254" y2="268" stroke="#0b0718" strokeWidth="7" />
      <line
        x1="8"
        y1="266"
        x2="254"
        y2="266"
        stroke="#8d7cc7"
        strokeOpacity="0.45"
        strokeWidth="1.4"
      />

      <line x1="8" y1="382" x2="254" y2="382" stroke="#0b0718" strokeWidth="8" />
      <line
        x1="8"
        y1="380"
        x2="254"
        y2="380"
        stroke="#8d7cc7"
        strokeOpacity="0.45"
        strokeWidth="1.4"
      />

      {/* Bottom gothic iron arch pickets */}
      {[23, 55, 89, 123, 157, 191, 223].map((x) => (
        <path
          key={x}
          d={`M${x - 14} 428 V402 C${x - 14} 388 ${x + 14} 388 ${x + 14} 402 V428`}
          fill="none"
          stroke="#130d26"
          strokeWidth="4"
        />
      ))}

      {/* Ornate center iron gate ring handle near seam */}
      <circle
        cx="236"
        cy="268"
        r="11"
        fill="none"
        stroke="#0b0718"
        strokeWidth="5"
      />
      <circle
        cx="236"
        cy="268"
        r="11"
        fill="none"
        stroke="#fff1b8"
        strokeOpacity="0.55"
        strokeWidth="1.5"
      />
    </svg>
  );
}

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
      className="crypt-overlay-enter pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#0c081c]/90 backdrop-blur-md"
    >
      {/* Deep twilight-violet glowing mist backdrop behind the opening gates */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 92% 72% at 50% 78%, rgba(139, 92, 246, 0.45) 0%, rgba(30, 20, 62, 0.9) 55%, rgba(10, 6, 22, 0.98) 100%)",
        }}
      />

      {/* Rolling violet fog waves parting behind the gates */}
      <div
        className="crypt-fog-left absolute -bottom-24 -left-[20%] h-[72vh] w-[85vw] rounded-[50%] blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(168, 85, 247, 0.36) 0%, rgba(76, 29, 149, 0.25) 48%, transparent 74%)",
        }}
      />
      <div
        className="crypt-fog-right absolute -right-[20%] -bottom-20 h-[74vh] w-[88vw] rounded-[50%] blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(192, 132, 252, 0.32) 0%, rgba(59, 34, 114, 0.26) 50%, transparent 74%)",
        }}
      />
      <div
        className="crypt-fog-center absolute -bottom-16 left-[10%] h-[68vh] w-[80vw] rounded-[50%] blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255, 241, 184, 0.2) 0%, rgba(168, 85, 247, 0.24) 42%, transparent 72%)",
        }}
      />

      {/* Rising ghostly sparks */}
      {EMBERS.map((mote, index) => (
        <span
          key={index}
          className="crypt-ember absolute bottom-[12%] rounded-full bg-moon shadow-[0_0_12px_3px_rgba(255,241,184,0.75)]"
          style={{
            left: mote.left,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            animationDelay: mote.delay,
          }}
        />
      ))}

      {/* Center glowing cross + "Opening the Crypt..." revealed THROUGH the opening iron gates */}
      <div className="crypt-through-gate relative z-10 flex flex-col items-center px-6 text-center">
        <svg
          aria-hidden="true"
          viewBox="0 0 36 44"
          className="h-11 w-9 drop-shadow-[0_0_20px_rgba(255,241,184,0.55)] sm:h-12 sm:w-10"
        >
          <path
            d="M15 3 H23 V14 H33 V22 H23 V42 H15 V22 H5 V14 H15 Z"
            fill="#0b0718"
            transform="translate(2, 2)"
          />
          <path
            d="M15 3 H23 V14 H33 V22 H23 V42 H15 V22 H5 V14 H15 Z"
            fill="#fff1b8"
          />
        </svg>

        <p className="crypt-text-pulse mt-4 font-logo text-3xl tracking-[0.12em] text-moon sm:text-5xl">
          Opening the Crypt...
        </p>

        <p className="mt-2 font-gothic-body text-sm tracking-[0.2em] text-stone uppercase sm:text-lg sm:tracking-[0.22em]">
          Parting the midnight fog
        </p>
      </div>

      {/* Foreground 3D Double Wrought-Iron Cemetery Gates swinging open! */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 flex items-end justify-center px-1.5 pb-0 sm:px-6"
      >
        <div className="relative flex h-[64vh] max-h-[520px] w-full max-w-5xl items-end sm:h-[84vh] sm:max-h-[720px]">
          {/* Perched gothic bat crest hovering above the archway center */}
          <svg
            viewBox="0 0 64 28"
            fill="#0b0718"
            className="animate-bat-wing absolute -top-2 left-1/2 z-30 h-7 w-16 -translate-x-1/2 drop-shadow-[0_0_12px_rgba(192,132,252,0.55)] sm:h-9 sm:w-20"
          >
            <path d="M32 14C29 9 22 4 12 6C15 10 11 14 2 15C10 18 15 21 18 25C22 20 26 19 29 21L32 25L35 21C38 19 42 20 46 25C49 21 54 18 62 15C53 14 49 10 52 6C42 4 35 9 32 14Z" />
          </svg>

          {/* Left Stone Pillar */}
          <GatePillar side="left" />

          {/* 3D Perspective Stage holding the two swinging wrought-iron doors */}
          <div
            className="flex h-[94%] flex-1 items-end"
            style={{ perspective: "1400px" }}
          >
            <div className="crypt-gate-left h-full w-1/2">
              <IronGateLeaf side="left" />
            </div>
            <div className="crypt-gate-right h-full w-1/2">
              <IronGateLeaf side="right" />
            </div>
          </div>

          {/* Right Stone Pillar */}
          <GatePillar side="right" />
        </div>
      </div>
    </div>,
    document.body
  );
}
