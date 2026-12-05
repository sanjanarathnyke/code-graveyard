const STARS = [
  { top: "5%", left: "7%", size: 2, delay: "0s" },
  { top: "11%", left: "16%", size: 1.5, delay: "1.4s" },
  { top: "7%", left: "28%", size: 2, delay: "2.2s" },
  { top: "15%", left: "41%", size: 1.5, delay: "0.7s" },
  { top: "8%", left: "53%", size: 2, delay: "3.1s" },
  { top: "22%", left: "11%", size: 1.5, delay: "2.8s" },
  { top: "19%", left: "84%", size: 2, delay: "1.1s" },
  { top: "27%", left: "24%", size: 1.5, delay: "3.9s" },
  { top: "12%", left: "92%", size: 1.5, delay: "0.3s" },
  { top: "25%", left: "48%", size: 1.5, delay: "4.2s" },
  { top: "31%", left: "79%", size: 2, delay: "2.1s" },
  { top: "18%", left: "35%", size: 1.5, delay: "1.8s" },
];

const ARCANE_SPARKS = [
  { left: "8%", bottom: "11%", size: 4, delay: "0s", alt: false, violet: true },
  { left: "17%", bottom: "16%", size: 3, delay: "2.2s", alt: true, violet: false },
  { left: "27%", bottom: "9%", size: 4, delay: "4.4s", alt: false, violet: true },
  { left: "38%", bottom: "14%", size: 3, delay: "1.1s", alt: true, violet: true },
  { left: "49%", bottom: "10%", size: 4, delay: "5.1s", alt: false, violet: false },
  { left: "61%", bottom: "13%", size: 3.5, delay: "2.9s", alt: true, violet: true },
  { left: "73%", bottom: "11%", size: 4, delay: "0.7s", alt: false, violet: true },
  { left: "84%", bottom: "15%", size: 3.5, delay: "5.8s", alt: true, violet: false },
  { left: "92%", bottom: "12%", size: 3, delay: "3.6s", alt: false, violet: true },
  { left: "44%", bottom: "22%", size: 2.5, delay: "6.8s", alt: false, violet: true },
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
      {/* Rich twilight indigo-to-arcane-violet sky gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 54% at 72% 18%, rgba(255, 241, 184, 0.24) 0%, rgba(124, 58, 237, 0.28) 32%, rgba(42, 23, 86, 0.72) 60%, rgba(14, 9, 32, 1) 92%)",
        }}
      />

      {/* Horizon violet mist glow behind castle & trees */}
      <div
        className="absolute inset-x-0 bottom-[14%] h-[42vh]"
        style={{
          background:
            "radial-gradient(ellipse 90% 60% at 50% 85%, rgba(168, 85, 247, 0.28) 0%, rgba(107, 33, 168, 0.16) 48%, transparent 78%)",
        }}
      />

      {/* Soft violet gothic night cloud banks */}
      <div
        className="animate-fog-slow absolute top-[6%] -left-[12%] h-36 w-[55vw] rounded-[50%] blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(99, 64, 168, 0.28) 0%, transparent 72%)",
        }}
      />
      <div
        className="animate-fog-slower absolute top-[12%] -right-[10%] h-40 w-[52vw] rounded-[50%] blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(139, 92, 246, 0.24) 0%, transparent 72%)",
        }}
      />

      {/* Twinkling starfield */}
      {STARS.map((star, idx) => (
        <span
          key={idx}
          className="animate-star-twinkle absolute rounded-full bg-moon/90"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDelay: star.delay,
          }}
        />
      ))}

      {/* Luminous harvest full moon + radiant lavender-gold halo */}
      <div className="animate-moon-pulse absolute top-14 right-4 sm:top-16 sm:right-14 md:right-24">
        <div
          className="h-20 w-20 rounded-full sm:h-36 sm:w-36 md:h-40 md:w-40"
          style={{
            background:
              "radial-gradient(circle at 38% 35%, #fffef2 0%, #fff1b8 54%, #edd382 100%)",
            boxShadow:
              "0 0 42px 16px rgba(255, 241, 184, 0.34), 0 0 110px 44px rgba(192, 132, 252, 0.24), 0 0 180px 75px rgba(124, 58, 237, 0.16)",
          }}
        >
          <div className="relative h-full w-full opacity-15">
            <span className="absolute top-7 left-6 h-5 w-5 rounded-full bg-[#7c6131]" />
            <span className="absolute top-14 right-7 h-7 w-7 rounded-full bg-[#7c6131]" />
            <span className="absolute bottom-6 left-11 h-4 w-4 rounded-full bg-[#7c6131]" />
          </div>
        </div>
      </div>

      {/* Gliding gothic bat flock */}
      <div
        className="animate-bat-glide absolute top-[17%] left-0 text-[#0c0719]"
        style={{ animationDelay: "0s" }}
      >
        <BatSilhouette className="h-4 w-9 drop-shadow-[0_0_8px_rgba(255,241,184,0.28)]" />
      </div>
      <div
        className="animate-bat-glide absolute top-[21%] left-0 text-[#0c0719]"
        style={{ animationDelay: "3.2s" }}
      >
        <BatSilhouette className="h-3 w-7 drop-shadow-[0_0_6px_rgba(192,132,252,0.3)]" />
      </div>
      <div
        className="animate-bat-glide-reverse absolute top-[13%] left-0 text-[#0c0719]"
        style={{ animationDelay: "5s" }}
      >
        <BatSilhouette className="h-3.5 w-8 drop-shadow-[0_0_8px_rgba(255,241,184,0.24)]" />
      </div>
      <div
        className="animate-bat-glide absolute top-[25%] left-0 text-[#0c0719]"
        style={{ animationDelay: "12s" }}
      >
        <BatSilhouette className="h-3.5 w-8 drop-shadow-[0_0_6px_rgba(192,132,252,0.28)]" />
      </div>

      {/* Floating arcane violet & moonlit sparks */}
      {ARCANE_SPARKS.map((spark, idx) => (
        <span
          key={idx}
          className={`absolute rounded-full ${
            spark.alt ? "animate-firefly-alt" : "animate-firefly"
          } ${spark.violet ? "bg-purple-300" : "bg-moon"}`}
          style={{
            left: spark.left,
            bottom: spark.bottom,
            width: `${spark.size}px`,
            height: `${spark.size}px`,
            animationDelay: spark.delay,
            boxShadow: spark.violet
              ? "0 0 12px 4px rgba(192, 132, 252, 0.72)"
              : "0 0 10px 3px rgba(255, 241, 184, 0.65)",
          }}
        />
      ))}

      {/* Rolling violet graveyard mist */}
      <div
        className="animate-fog-slow absolute -right-[18%] bottom-14 -left-[18%] h-52 rounded-[50%] blur-3xl sm:h-64"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(168, 85, 247, 0.24) 0%, rgba(76, 29, 149, 0.14) 52%, transparent 76%)",
        }}
      />
      <div
        className="animate-fog-slower absolute -right-[22%] bottom-2 -left-[22%] h-44 rounded-[50%] blur-2xl sm:h-52"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255, 241, 184, 0.1) 0%, rgba(147, 51, 234, 0.16) 48%, transparent 75%)",
        }}
      />

      {/* Gothic haunted castle, spires, dead trees, crooked crosses & glowing violet ground cracks */}
      <svg
        viewBox="0 0 1440 280"
        preserveAspectRatio="none"
        className="absolute right-0 bottom-0 left-0 h-36 w-full sm:h-52 md:h-60"
      >
        {/* Distant haunted gothic cathedral / town spires (left) */}
        <g fill="#1c1438" opacity="0.92">
          <path d="M58 230 V106 L86 38 L114 106 V230 Z" />
          <path d="M114 230 V142 H190 V120 L212 104 L234 120 V230 Z" />
          <path d="M234 230 V124 L256 64 L278 124 V230 Z" />
          <path d="M278 230 V156 L326 128 L374 156 V230 Z" />
          <path d="M402 230 V146 L422 92 L442 146 V230 Z" />
          <path d="M442 230 V172 H502 V146 L520 120 L538 146 V230 Z" />
          {/* Warm candlelit gothic windows */}
          <rect x="82" y="128" width="8" height="14" rx="4" fill="#ffe58f" opacity="0.7" />
          <rect x="252" y="138" width="7" height="13" rx="3.5" fill="#ffe58f" opacity="0.65" />
          <rect x="418" y="160" width="6" height="12" rx="3" fill="#ffe58f" opacity="0.6" />
          <rect x="470" y="182" width="7" height="12" rx="3" fill="#ffe58f" opacity="0.55" />
        </g>

        {/* Haunted gothic castle silhouette on right hill */}
        <g fill="#171030" opacity="0.95">
          <path d="M1070 230 Q1210 155 1370 230 Z" />
          {/* Left turret */}
          <path d="M1140 206 V118 L1158 72 L1176 118 V206 Z" />
          {/* Central tall spire */}
          <path d="M1182 206 V86 L1212 22 L1242 86 V206 Z" />
          {/* Main keep */}
          <rect x="1162" y="126" width="110" height="84" />
          {/* Right turret */}
          <path d="M1260 206 V112 L1278 66 L1296 112 V206 Z" />
          {/* Glowing warm castle gate & windows */}
          <path d="M1204 198 V174 C1204 166 1220 166 1220 174 V198 Z" fill="#ffe58f" opacity="0.9" />
          <rect x="1154" y="134" width="6" height="11" rx="3" fill="#ffe58f" opacity="0.75" />
          <rect x="1208" y="114" width="8" height="14" rx="4" fill="#ffe58f" opacity="0.82" />
          <rect x="1274" y="130" width="6" height="11" rx="3" fill="#ffe58f" opacity="0.75" />
        </g>

        {/* Midground violet-indigo graveyard hill */}
        <path
          d="M0,196 C210,158 380,206 580,174 C780,142 970,198 1180,164 C1310,144 1395,168 1440,160 L1440,280 L0,280 Z"
          fill="#150f2b"
        />

        {/* Gnarled bare trees (left & right foreground frame) */}
        <path
          d="M30,262 L38,168 L10,128 L17,124 L40,152 L44,104 L24,74 L31,70 L47,92 L56,56 L62,59 L55,98 L82,72 L87,78 L58,112 L53,160 L88,132 L92,138 L56,174 L62,262 Z"
          fill="#0a0616"
        />
        <path
          d="M1402,264 L1394,172 L1426,134 L1418,129 L1392,156 L1386,108 L1408,76 L1401,72 L1384,96 L1374,60 L1368,63 L1376,102 L1348,78 L1343,84 L1374,116 L1380,164 L1350,140 L1345,146 L1378,178 L1372,264 Z"
          fill="#0a0616"
        />

        {/* Crooked stone crosses & distant tombstones along the hill */}
        <g fill="#0e091f">
          {/* Left Celtic-style stone cross */}
          <path d="M236 226 V164 H216 V152 H236 V134 H248 V152 H268 V164 H248 V226 Z" />
          <path d="M180 232 V204 C180 194 202 194 202 204 V232 Z" transform="rotate(-6 191 218)" />
          {/* Right tilted cross & headstone */}
          <path d="M1176 224 V162 H1156 V150 H1176 V132 H1188 V150 H1208 V162 H1188 V224 Z" transform="rotate(7 1182 180)" />
          <path d="M1238 232 V200 C1238 190 1262 190 1262 200 V232 Z" transform="rotate(5 1250 216)" />
        </g>

        {/* Foreground dark obsidian-violet graveyard earth */}
        <path
          d="M0,224 C250,200 480,236 730,214 C980,192 1210,234 1440,212 L1440,280 L0,280 Z"
          fill="#0b0718"
        />

        {/* Glowing arcane purple cracks in the foreground soil (signature detail from reference!) */}
        <g
          className="animate-crack-pulse"
          fill="none"
          stroke="#c084fc"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M275 276 L312 254 L348 258 L382 242" />
          <path d="M510 278 L544 252 L572 256 L598 238" />
          <path d="M842 244 L876 260 L912 256 L948 278" />
          <path d="M1068 274 L1106 254 L1140 258 L1172 244" />
        </g>
        <g
          className="animate-crack-pulse"
          fill="none"
          stroke="#f5d0fe"
          strokeWidth="1"
          strokeLinecap="round"
        >
          <path d="M512 277 L544 252 L572 256 L596 239" />
          <path d="M844 245 L876 260 L912 256 L946 277" />
        </g>
      </svg>

      {/* Subtle deep indigo edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 54%, rgba(7, 4, 18, 0.62) 100%)",
        }}
      />
    </div>
  );
}
