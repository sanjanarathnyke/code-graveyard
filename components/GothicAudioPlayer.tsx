"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const TARGET_VOLUME = 0.42;

export function GothicAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const fadeFrameRef = useRef<number | null>(null);
  const unlockCleanupRef = useRef<(() => void) | null>(null);

  // Always default to active mode when the site opens
  const [isEnabled, setIsEnabled] = useState(true);
  const [isActuallyPlaying, setIsActuallyPlaying] = useState(false);

  function cancelFade() {
    if (fadeFrameRef.current !== null) {
      window.cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
  }

  function clearUnlockListeners() {
    if (unlockCleanupRef.current) {
      unlockCleanupRef.current();
      unlockCleanupRef.current = null;
    }
  }

  function fadeVolume(
    audio: HTMLAudioElement,
    to: number,
    durationMs: number,
    onDone?: () => void
  ) {
    cancelFade();
    const from = audio.volume;
    const start = performance.now();

    function step(now: number) {
      const progress = Math.min(1, (now - start) / durationMs);
      audio.volume = Math.max(0, Math.min(1, from + (to - from) * progress));
      if (progress < 1) {
        fadeFrameRef.current = window.requestAnimationFrame(step);
      } else {
        fadeFrameRef.current = null;
        onDone?.();
      }
    }

    fadeFrameRef.current = window.requestAnimationFrame(step);
  }

  async function startAudio() {
    const audio = audioRef.current;
    if (!audio) return;
    clearUnlockListeners();
    setIsEnabled(true);

    try {
      audio.muted = false;
      audio.volume = 0;
      await audio.play();
      setIsActuallyPlaying(true);
      fadeVolume(audio, TARGET_VOLUME, 700);
    } catch {
      setIsActuallyPlaying(false);
    }
  }

  function stopAudio() {
    const audio = audioRef.current;
    clearUnlockListeners();
    setIsEnabled(false);
    setIsActuallyPlaying(false);

    if (!audio) return;
    fadeVolume(audio, 0, 300, () => {
      audio.pause();
    });
  }

  function handleToggle() {
    if (isEnabled && isActuallyPlaying) {
      stopAudio();
    } else if (isEnabled && !isActuallyPlaying) {
      void startAudio();
    } else {
      void startAudio();
    }
  }

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let cancelled = false;

    const tryPlayNow = () => {
      if (cancelled) return;
      audio.muted = false;
      audio.volume = TARGET_VOLUME;
      const playPromise = audio.play();
      if (!playPromise) {
        setIsActuallyPlaying(true);
        clearUnlockListeners();
        return;
      }

      playPromise
        .then(() => {
          if (cancelled) return;
          setIsEnabled(true);
          setIsActuallyPlaying(true);
          clearUnlockListeners();
        })
        .catch(() => {
          if (cancelled) return;
          setIsActuallyPlaying(false);
          attachUnlockListeners();
        });
    };

    const handleFirstGesture = (event: Event) => {
      if (
        buttonRef.current &&
        event.target instanceof Node &&
        buttonRef.current.contains(event.target)
      ) {
        return;
      }
      if (!audio.paused) {
        clearUnlockListeners();
        setIsActuallyPlaying(true);
        return;
      }
      tryPlayNow();
    };

    const attachUnlockListeners = () => {
      if (unlockCleanupRef.current) return;
      const events = [
        "pointerdown",
        "mousedown",
        "keydown",
        "touchstart",
        "click",
      ] as const;
      for (const evt of events) {
        window.addEventListener(evt, handleFirstGesture, { capture: true });
      }
      unlockCleanupRef.current = () => {
        for (const evt of events) {
          window.removeEventListener(evt, handleFirstGesture, {
            capture: true,
          });
        }
      };
    };

    const handlePlaying = () => {
      if (!cancelled) {
        setIsActuallyPlaying(true);
        clearUnlockListeners();
      }
    };

    audio.addEventListener("playing", handlePlaying);
    tryPlayNow();

    return () => {
      cancelled = true;
      audio.removeEventListener("playing", handlePlaying);
      cancelFade();
      clearUnlockListeners();
    };
  }, []);

  return (
    <div className="fixed top-2.5 right-2.5 z-40 sm:top-3.5 sm:right-5">
      <audio
        ref={audioRef}
        src="/sound/graveyard-reflections.mp3"
        autoPlay
        loop
        preload="auto"
      />

      <motion.button
        ref={buttonRef}
        type="button"
        onClick={handleToggle}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        aria-pressed={isEnabled}
        aria-label={
          isEnabled
            ? "Silence Abyssal Echoes"
            : "Awaken Abyssal Echoes"
        }
        title={
          isEnabled
            ? "Click to seal the sound into silence"
            : "Click to unleash the Abyssal Echoes"
        }
        className={`group relative flex cursor-pointer items-center gap-1.5 overflow-hidden rounded-full border px-2.5 py-1.5 backdrop-blur-md transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400 sm:gap-2.5 sm:px-4 sm:py-2 ${
          isEnabled
            ? "border-purple-500/65 bg-[#1a1236]/90 text-moon shadow-[0_0_26px_rgba(168,85,247,0.34)] hover:border-moon/65"
            : "border-stone-dark/90 bg-surface/85 text-stone shadow-[0_8px_24px_rgba(7,4,18,0.55)] hover:border-purple-500/55 hover:text-foreground"
        }`}
      >
        {/* Subtle violet top ember sheen */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent to-transparent ${
            isEnabled ? "via-purple-400/80" : "via-stone/35"
          }`}
        />

        {/* Soft arcane pulse when waiting for browser gesture */}
        {isEnabled && !isActuallyPlaying && (
          <span
            aria-hidden="true"
            className="animate-ping-slow pointer-events-none absolute inset-0 rounded-full border border-purple-400/40"
          />
        )}

        {/* Mini horned demonic skull sigil */}
        <span className="relative flex h-5 w-5 items-center justify-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 28 24"
            fill="none"
            className="h-5 w-5"
          >
            {/* Curved horns */}
            <path
              d="M7 10 C3 8 2 4 4 2 C5 5 7 6.5 10 7"
              stroke={isEnabled ? "#c084fc" : "#7c72a0"}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M21 10 C25 8 26 4 24 2 C23 5 21 6.5 18 7"
              stroke={isEnabled ? "#c084fc" : "#7c72a0"}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Skull */}
            <path
              d="M14 5 C9.2 5 7 8.8 7 13 C7 15.6 8.3 17.6 10 18.8 L10.5 22 H17.5 L18 18.8 C19.7 17.6 21 15.6 21 13 C21 8.8 18.8 5 14 5 Z"
              fill="#150f2c"
              stroke={isEnabled ? "#fff1b8" : "#7c72a0"}
              strokeOpacity={isEnabled ? 0.9 : 0.7}
              strokeWidth="1.3"
            />
            {/* Glowing arcane violet eyes when active, hollow dark when silenced */}
            <circle
              cx="11.4"
              cy="12.8"
              r="1.4"
              fill={isEnabled ? "#d8b4fe" : "#3a2d63"}
            />
            <circle
              cx="16.6"
              cy="12.8"
              r="1.4"
              fill={isEnabled ? "#d8b4fe" : "#3a2d63"}
            />
          </svg>
        </span>

        {/* Arcane violet equalizer bars */}
        <span
          aria-hidden="true"
          className="flex h-3.5 items-end gap-[2.5px]"
        >
          <span
            className={`w-[2px] rounded-full transition-all ${
              isEnabled
                ? "animate-crypt-bar-1 bg-purple-400"
                : "h-1 bg-stone-dark"
            }`}
          />
          <span
            className={`w-[2px] rounded-full transition-all ${
              isEnabled
                ? "animate-crypt-bar-2 bg-moon"
                : "h-1.5 bg-stone-dark"
            }`}
          />
          <span
            className={`w-[2px] rounded-full transition-all ${
              isEnabled
                ? "animate-crypt-bar-3 bg-fuchsia-400"
                : "h-1 bg-stone-dark"
            }`}
          />
        </span>

        {/* Pure demonic-vibe label — compact on phones, full on sm+ */}
        <span
          className={`font-heading text-[10px] font-semibold tracking-[0.14em] uppercase sm:text-xs sm:tracking-[0.16em] ${
            isEnabled ? "text-moon" : "text-stone"
          }`}
        >
          <span className="sm:hidden">
            {isEnabled ? "Echoes" : "Silent"}
          </span>
          <span className="hidden sm:inline">
            {isEnabled ? "Abyssal Echoes" : "Sealed Silence"}
          </span>
        </span>
      </motion.button>
    </div>
  );
}
