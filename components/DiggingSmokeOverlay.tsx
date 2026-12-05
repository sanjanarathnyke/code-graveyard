"use client";

import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";

const emptySubscribe = () => () => {};

interface DiggingSmokeOverlayProps {
  active: boolean;
  label?: string;
}

const SMOKE_PUFFS = [
  { left: "-8%", size: 420, delay: 0, driftX: 48, duration: 1.5, tint: "rgba(139, 148, 158, 0.34)" },
  { left: "14%", size: 480, delay: 0.06, driftX: -36, duration: 1.7, tint: "rgba(61, 68, 77, 0.48)" },
  { left: "36%", size: 520, delay: 0.03, driftX: 28, duration: 1.6, tint: "rgba(242, 233, 201, 0.14)" },
  { left: "58%", size: 460, delay: 0.09, driftX: -44, duration: 1.65, tint: "rgba(139, 148, 158, 0.32)" },
  { left: "78%", size: 420, delay: 0.04, driftX: -26, duration: 1.55, tint: "rgba(61, 68, 77, 0.45)" },
  { left: "26%", size: 360, delay: 0.14, driftX: 40, duration: 1.8, tint: "rgba(123, 160, 91, 0.14)" },
  { left: "64%", size: 380, delay: 0.12, driftX: -32, duration: 1.75, tint: "rgba(242, 233, 201, 0.12)" },
];

const ASH_MOTES = [
  { left: "18%", delay: 0.05, size: 4, driftX: 22 },
  { left: "31%", delay: 0.15, size: 3, driftX: -18 },
  { left: "44%", delay: 0.08, size: 5, driftX: 16 },
  { left: "53%", delay: 0.2, size: 3, driftX: -24 },
  { left: "67%", delay: 0.12, size: 4, driftX: 20 },
  { left: "79%", delay: 0.18, size: 3, driftX: -14 },
];

export function DiggingSmokeOverlay({
  active,
  label = "Unsealing the crypt...",
}: DiggingSmokeOverlayProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {active && (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.32 }}
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-background/60 backdrop-blur-[3px]"
        >
          {/* Rising mist curtain from ground */}
          <motion.div
            initial={{ y: "45%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-12%", opacity: 0 }}
            transition={{ duration: 0.75, ease: "easeOut" }}
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(0deg, rgba(11,15,20,0.95) 0%, rgba(21,27,35,0.72) 48%, rgba(11,15,20,0.35) 100%)",
            }}
          />

          {/* Billowing smoke clouds */}
          {SMOKE_PUFFS.map((puff, index) => (
            <motion.div
              key={index}
              initial={{ y: "65vh", scale: 0.55, opacity: 0, x: 0 }}
              animate={{
                y: ["50vh", "8vh", "-18vh"],
                scale: [0.65, 1.18, 1.48],
                opacity: [0, 0.92, 0.45],
                x: [0, puff.driftX * 0.5, puff.driftX],
              }}
              exit={{ opacity: 0, scale: 1.65 }}
              transition={{
                duration: puff.duration,
                delay: puff.delay,
                ease: "easeOut",
              }}
              className="absolute bottom-0 rounded-full blur-3xl"
              style={{
                left: puff.left,
                width: `${puff.size}px`,
                height: `${puff.size}px`,
                background: `radial-gradient(circle, ${puff.tint} 0%, rgba(21, 27, 35, 0.14) 55%, transparent 72%)`,
              }}
            />
          ))}

          {/* Floating spectral embers / ash motes */}
          {ASH_MOTES.map((mote, index) => (
            <motion.span
              key={`mote-${index}`}
              initial={{ y: "40vh", opacity: 0, x: 0 }}
              animate={{
                y: ["35vh", "-25vh"],
                opacity: [0, 0.9, 0],
                x: [0, mote.driftX],
              }}
              transition={{
                duration: 1.4,
                delay: mote.delay,
                repeat: Infinity,
                ease: "easeOut",
              }}
              className="absolute bottom-10 rounded-full bg-moon shadow-[0_0_10px_rgba(242,233,201,0.85)]"
              style={{
                left: mote.left,
                width: `${mote.size}px`,
                height: `${mote.size}px`,
              }}
            />
          ))}

          {/* Centered gothic unsealing emblem */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05, y: -12 }}
            transition={{ type: "spring", stiffness: 140, damping: 16 }}
            className="relative z-10 flex flex-col items-center rounded-2xl border border-moon/35 bg-surface/85 px-8 py-6 text-center shadow-[0_0_50px_rgba(0,0,0,0.75)] backdrop-blur-md"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 36 44"
              fill="none"
              className="h-10 w-8 text-moon drop-shadow-[0_0_12px_rgba(242,233,201,0.35)]"
            >
              <path
                d="M5 40V17C5 9.2 10.8 3 18 3C25.2 3 31 9.2 31 17V40H5Z"
                stroke="currentColor"
                strokeWidth="2"
                fill="rgba(21,27,35,0.8)"
              />
              <path
                d="M18 11V24M13.5 15.5H22.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M2 41H34"
                stroke="#7ba05b"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
            <p className="mt-3 font-heading text-base font-semibold tracking-[0.16em] text-moon uppercase sm:text-lg">
              {label}
            </p>
            <p className="mt-1 text-xs text-stone">
              Parting the midnight fog
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
