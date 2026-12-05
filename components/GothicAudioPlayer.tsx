"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const TARGET_VOLUME = 0.42;

export function GothicAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const fadeFrameRef = useRef<number | null>(null);
  const unlockCleanupRef = useRef<(() => void) | null>(null);

  // Always default to ON mode when the site opens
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
      // Browser blocked initial autoplay before interaction; clicking plays immediately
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
      const events = ["pointerdown", "mousedown", "keydown", "touchstart", "click"] as const;
      for (const evt of events) {
        window.addEventListener(evt, handleFirstGesture, { capture: true });
      }
      unlockCleanupRef.current = () => {
        for (const evt of events) {
          window.removeEventListener(evt, handleFirstGesture, { capture: true });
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
    <div className="fixed top-3 right-3 z-40 sm:top-3.5 sm:right-5">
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
            ? "Mute graveyard ambience music"
            : "Play graveyard ambience music"
        }
        title={
          isEnabled && isActuallyPlaying
            ? "Silence Crypt Audio"
            : isEnabled
              ? "Click to Awaken Crypt Audio"
              : "Awaken Crypt Audio (Graveyard Reflections)"
        }
        className={`group relative flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-full border px-3.5 py-2 backdrop-blur-md transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moon ${
          isEnabled
            ? "border-moon/55 bg-surface/90 text-moon shadow-[0_0_24px_rgba(242,233,201,0.18)]"
            : "border-stone-dark/90 bg-surface/85 text-stone hover:border-moon/45 hover:text-foreground shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
        }`}
      >
        {/* Subtle inner moonlit sheen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-moon/45 to-transparent"
        />

        {/* Soft pulse if browser is waiting for first gesture to start audio */}
        {isEnabled && !isActuallyPlaying && (
          <span
            aria-hidden="true"
            className="animate-ping-slow pointer-events-none absolute inset-0 rounded-full border border-moon/30"
          />
        )}

        {/* Gothic lantern / cathedral bell crest SVG */}
        <span className="relative flex h-5 w-5 items-center justify-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            className={`h-4 w-4 transition-colors ${
              isEnabled ? "text-moon" : "text-stone group-hover:text-moon/80"
            }`}
          >
            <path
              d="M12 2.5C8.8 4.4 7 7.2 7 11.2V15.5L5.2 17.5H18.8L17 15.5V11.2C17 7.2 15.2 4.4 12 2.5Z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M10 17.5C10.3 19 11.1 20 12 20C12.9 20 13.7 19 14 17.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {isEnabled ? (
              <path
                d="M12 8.2C13 9.7 13.3 11 12.6 12.2C12.3 12.7 11.7 12.7 11.4 12.2C10.7 11 11 9.7 12 8.2Z"
                fill="currentColor"
              />
            ) : (
              <path
                d="M4.5 4.5L19.5 19.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            )}
          </svg>
        </span>

        {/* Gothic organ-pipe animated bars */}
        <span
          aria-hidden="true"
          className="flex h-3.5 items-end gap-[2.5px]"
        >
          <span
            className={`w-[2px] rounded-full transition-all ${
              isEnabled
                ? "animate-crypt-bar-1 bg-moss"
                : "h-1 bg-stone-dark"
            }`}
          />
          <span
            className={`w-[2px] rounded-full transition-all ${
              isEnabled
                ? "animate-crypt-bar-2 bg-moon"
                : "h-2 bg-stone-dark"
            }`}
          />
          <span
            className={`w-[2px] rounded-full transition-all ${
              isEnabled
                ? "animate-crypt-bar-3 bg-moss"
                : "h-1.5 bg-stone-dark"
            }`}
          />
        </span>

        {/* Thematic gothic text label */}
        <span className="flex items-center gap-1.5 font-heading text-[11px] font-semibold tracking-[0.14em] uppercase sm:text-xs">
          <span>Crypt Audio</span>
          <span
            className={`rounded px-1.5 py-0.5 text-[9px] tracking-[0.18em] ${
              isEnabled
                ? "bg-moss/25 text-moss border border-moss/40"
                : "bg-background/70 text-stone border border-stone-dark"
            }`}
          >
            {isEnabled ? "ON" : "OFF"}
          </span>
        </span>
      </motion.button>
    </div>
  );
}
