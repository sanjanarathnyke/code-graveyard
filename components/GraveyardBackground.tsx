const STARS = [
  { top: "7%", left: "10%", size: 2, delay: "0s" },
  { top: "14%", left: "24%", size: 1.5, delay: "1.4s" },
  { top: "9%", left: "41%", size: 2, delay: "2.2s" },
  { top: "19%", left: "58%", size: 1.5, delay: "0.7s" },
  { top: "11%", left: "71%", size: 2, delay: "3.1s" },
  { top: "27%", left: "15%", size: 1.5, delay: "2.8s" },
  { top: "24%", left: "86%", size: 2, delay: "1.1s" },
  { top: "32%", left: "34%", size: 1.5, delay: "3.9s" },
  { top: "16%", left: "92%", size: 1.5, delay: "0.3s" },
  { top: "29%", left: "66%", size: 1.5, delay: "4.2s" },
];

export function GraveyardBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      {/* Midnight sky gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 78% 12%, rgba(242, 233, 201, 0.12) 0%, rgba(21, 27, 35, 0.55) 42%, rgba(11, 15, 20, 1) 82%)",
        }}
      />

      {/* Twinkling stars */}
      {STARS.map((star, idx) => (
        <span
          key={idx}
          className="animate-star-twinkle absolute rounded-full bg-moon/80"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
          }}
        />
      ))}

      {/* Moon + soft halo */}
      <div className="absolute top-8 right-6 sm:top-12 sm:right-14 md:right-24">
        <div
          className="h-24 w-24 rounded-full sm:h-32 sm:w-32"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, #fff9e6 0%, #f2e9c9 55%, #d9cba0 100%)",
            boxShadow:
              "0 0 48px 14px rgba(242, 233, 201, 0.22), 0 0 110px 36px rgba(242, 233, 201, 0.09)",
          }}
        >
          {/* Subtle moon craters */}
          <div className="relative h-full w-full opacity-20">
            <span className="absolute top-6 left-5 h-4 w-4 rounded-full bg-stone-dark/70" />
            <span className="absolute top-12 right-6 h-6 w-6 rounded-full bg-stone-dark/50" />
            <span className="absolute bottom-5 left-9 h-3 w-3 rounded-full bg-stone-dark/60" />
          </div>
        </div>
      </div>

      {/* Soft layered CSS fog near ground */}
      <div
        className="animate-fog-slow absolute -right-[15%] bottom-10 -left-[15%] h-48 rounded-[50%] blur-3xl sm:h-60"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(139, 148, 158, 0.16) 0%, rgba(21, 27, 35, 0.08) 55%, transparent 75%)",
        }}
      />
      <div
        className="animate-fog-slower absolute -right-[20%] bottom-0 -left-[20%] h-40 rounded-[50%] blur-2xl sm:h-48"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(242, 233, 201, 0.07) 0%, rgba(123, 160, 91, 0.06) 45%, transparent 75%)",
        }}
      />

      {/* Rolling hills & grass silhouette line along bottom */}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="absolute right-0 bottom-0 left-0 h-20 w-full sm:h-28"
      >
        <path
          d="M0,118 C180,82 340,132 540,104 C740,76 920,126 1140,94 C1280,74 1380,96 1440,88 L1440,160 L0,160 Z"
          fill="#101720"
        />
        <path
          d="M0,134 C220,116 420,146 680,126 C940,106 1180,142 1440,120 L1440,160 L0,160 Z"
          fill="#0d131a"
        />
        {/* Subtle grass tufts along the ridge */}
        <path
          d="M0,146 Q120,138 240,145 T480,143 T720,146 T960,142 T1200,145 T1440,142 L1440,160 L0,160 Z"
          fill="#16211a"
          opacity="0.72"
        />
      </svg>
    </div>
  );
}
