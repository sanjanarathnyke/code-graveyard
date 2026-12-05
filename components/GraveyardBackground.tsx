const STARS = [
  { top: "6%", left: "8%", size: 2, delay: "0s" },
  { top: "13%", left: "19%", size: 1.5, delay: "1.4s" },
  { top: "8%", left: "34%", size: 2, delay: "2.2s" },
  { top: "17%", left: "48%", size: 1.5, delay: "0.7s" },
  { top: "10%", left: "63%", size: 2, delay: "3.1s" },
  { top: "24%", left: "12%", size: 1.5, delay: "2.8s" },
  { top: "22%", left: "78%", size: 2, delay: "1.1s" },
  { top: "30%", left: "29%", size: 1.5, delay: "3.9s" },
  { top: "15%", left: "91%", size: 1.5, delay: "0.3s" },
  { top: "28%", left: "58%", size: 1.5, delay: "4.2s" },
  { top: "35%", left: "85%", size: 2, delay: "2.1s" },
  { top: "21%", left: "40%", size: 1.5, delay: "1.8s" },
];

const FIREFLIES = [
  { left: "9%", bottom: "11%", size: 4, delay: "0s", alt: false, moss: false },
  { left: "18%", bottom: "15%", size: 3, delay: "2.4s", alt: true, moss: true },
  { left: "29%", bottom: "9%", size: 3.5, delay: "4.8s", alt: false, moss: false },
  { left: "42%", bottom: "14%", size: 3, delay: "1.2s", alt: true, moss: true },
  { left: "54%", bottom: "10%", size: 4, delay: "5.5s", alt: false, moss: false },
  { left: "66%", bottom: "13%", size: 3, delay: "3.1s", alt: true, moss: true },
  { left: "77%", bottom: "11%", size: 4, delay: "0.8s", alt: false, moss: false },
  { left: "89%", bottom: "16%", size: 3.5, delay: "6.2s", alt: true, moss: true },
  { left: "36%", bottom: "22%", size: 2.5, delay: "7.4s", alt: false, moss: false },
  { left: "72%", bottom: "20%", size: 2.5, delay: "4.1s", alt: true, moss: false },
];

function BatSilhouette({ className = "w-9 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 28"
      fill="currentColor"
      className={`animate-bat-wing ${className}`}
    >
      <path d="M32 14C29 9 22 4 12 6C15 10 11 14 2 15C10 18 15 21 18 25C22 20 26 19 29 21L32 25L35 21C38 19 42 20 46 25C49 21 54 18 62 15C53 14 49 10 52 6C42 4 35 9 32 14Z" />
    </svg>
  );
}

export function GraveyardBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background"
    >
      {/* Midnight gothic sky gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 78% 58% at 78% 16%, rgba(242, 233, 201, 0.14) 0%, rgba(21, 27, 35, 0.62) 42%, rgba(11, 15, 20, 1) 82%)",
        }}
      />

      {/* Twinkling starfield */}
      {STARS.map((star, idx) => (
        <span
          key={idx}
          className="animate-star-twinkle absolute rounded-full bg-moon/85"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
          }}
        />
      ))}

      {/* Moon + breathing halo (placed cleanly below top-right audio control) */}
      <div className="animate-moon-pulse absolute top-16 right-6 sm:top-20 sm:right-14 md:right-24">
        <div
          className="h-24 w-24 rounded-full sm:h-32 sm:w-32"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, #fffaf0 0%, #f2e9c9 54%, #d7c798 100%)",
            boxShadow:
              "0 0 54px 18px rgba(242, 233, 201, 0.24), 0 0 125px 44px rgba(242, 233, 201, 0.1)",
          }}
        >
          <div className="relative h-full w-full opacity-20">
            <span className="absolute top-6 left-5 h-4 w-4 rounded-full bg-stone-dark/70" />
            <span className="absolute top-12 right-6 h-6 w-6 rounded-full bg-stone-dark/50" />
            <span className="absolute bottom-5 left-9 h-3 w-3 rounded-full bg-stone-dark/60" />
          </div>
        </div>
      </div>

      {/* Gliding gothic bats */}
      <div
        className="animate-bat-glide absolute top-[18%] left-0 text-[#070a0e]"
        style={{ animationDelay: "1s" }}
      >
        <BatSilhouette className="h-4 w-9 drop-shadow-[0_0_6px_rgba(242,233,201,0.18)]" />
      </div>
      <div
        className="animate-bat-glide absolute top-[25%] left-0 text-[#070a0e]"
        style={{ animationDelay: "11s" }}
      >
        <BatSilhouette className="h-3 w-7 drop-shadow-[0_0_5px_rgba(242,233,201,0.14)]" />
      </div>
      <div
        className="animate-bat-glide-reverse absolute top-[14%] left-0 text-[#070a0e]"
        style={{ animationDelay: "5s" }}
      >
        <BatSilhouette className="h-3.5 w-8 drop-shadow-[0_0_6px_rgba(242,233,201,0.16)]" />
      </div>

      {/* Floating spectral fireflies & mossy wisps */}
      {FIREFLIES.map((fly, idx) => (
        <span
          key={idx}
          className={`absolute rounded-full ${
            fly.alt ? "animate-firefly-alt" : "animate-firefly"
          } ${fly.moss ? "bg-moss/90" : "bg-moon/90"}`}
          style={{
            left: fly.left,
            bottom: fly.bottom,
            width: `${fly.size}px`,
            height: `${fly.size}px`,
            animationDelay: fly.delay,
            boxShadow: fly.moss
              ? "0 0 10px 3px rgba(123, 160, 91, 0.55)"
              : "0 0 10px 3px rgba(242, 233, 201, 0.55)",
          }}
        />
      ))}

      {/* Soft layered drifting graveyard fog */}
      <div
        className="animate-fog-slow absolute -right-[18%] bottom-14 -left-[18%] h-52 rounded-[50%] blur-3xl sm:h-64"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(139, 148, 158, 0.2) 0%, rgba(21, 27, 35, 0.1) 55%, transparent 75%)",
        }}
      />
      <div
        className="animate-fog-slower absolute -right-[22%] bottom-2 -left-[22%] h-44 rounded-[50%] blur-2xl sm:h-52"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(242, 233, 201, 0.09) 0%, rgba(123, 160, 91, 0.09) 45%, transparent 75%)",
        }}
      />

      {/* Gothic horizon: gnarled bare trees, wrought-iron spires, distant headstones, and grass line */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="absolute right-0 bottom-0 left-0 h-28 w-full sm:h-40"
      >
        {/* Distant misty hill */}
        <path
          d="M0,152 C190,114 360,164 560,132 C760,100 940,156 1160,122 C1300,100 1390,124 1440,116 L1440,220 L0,220 Z"
          fill="#101720"
        />

        {/* Gnarled bare tree silhouette (left) */}
        <path
          d="M42,200 L48,132 L26,104 L32,101 L50,121 L54,84 L38,62 L44,59 L56,74 L63,48 L68,50 L62,80 L84,60 L88,65 L64,90 L60,126 L86,106 L90,111 L61,138 L66,200 Z"
          fill="#0b1017"
          opacity="0.92"
        />

        {/* Gnarled bare tree silhouette (right) */}
        <path
          d="M1384,205 L1378,136 L1404,108 L1398,104 L1377,125 L1372,88 L1390,64 L1384,61 L1370,78 L1362,52 L1356,54 L1364,84 L1340,66 L1336,71 L1362,94 L1366,130 L1342,114 L1338,119 L1364,142 L1358,205 Z"
          fill="#0b1017"
          opacity="0.92"
        />

        {/* Distant crooked tombstones along the ridge */}
        <g fill="#0c1118" opacity="0.88">
          <path d="M222,162 V141 C222,135 236,135 236,141 V162 Z" />
          <path d="M266,166 V149 C266,144 278,144 278,149 V166 Z" transform="rotate(-4 272 158)" />
          <path d="M1142,158 V136 C1142,130 1156,130 1156,136 V158 Z" transform="rotate(3 1149 148)" />
          <path d="M1194,162 V145 C1194,140 1206,140 1206,145 V162 Z" />
        </g>

        {/* Wrought-iron cemetery fence rail + gothic spears */}
        <g stroke="#141c26" strokeWidth="2.5" opacity="0.85">
          <line x1="0" y1="176" x2="1440" y2="176" />
          <line x1="0" y1="194" x2="1440" y2="194" />
          {Array.from({ length: 36 }).map((_, i) => {
            const x = i * 41 + 14;
            return (
              <g key={i}>
                <line x1={x} y1="162" x2={x} y2="215" />
                <path d={`M${x - 3},166 L${x},158 L${x + 3},166`} fill="#141c26" stroke="none" />
              </g>
            );
          })}
        </g>

        {/* Foreground ridge + mossy grass line */}
        <path
          d="M0,188 C220,172 420,198 680,180 C940,162 1180,196 1440,176 L1440,220 L0,220 Z"
          fill="#0c1219"
        />
        <path
          d="M0,202 Q120,192 240,200 T480,198 T720,202 T960,197 T1200,201 T1440,197 L1440,220 L0,220 Z"
          fill="#17241b"
          opacity="0.82"
        />
      </svg>

      {/* Subtle gothic edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 58%, rgba(4, 7, 10, 0.58) 100%)",
        }}
      />
    </div>
  );
}
