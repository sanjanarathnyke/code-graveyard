"use client";

/** Tattered-shroud floating horror ghost with hollow dark eyes and ragged arms */
function TatteredGhostSvg({
  className,
  idPrefix,
}: {
  className?: string;
  idPrefix: string;
}) {
  return (
    <svg viewBox="0 0 220 220" fill="none" className={className}>
      <defs>
        <linearGradient
          id={`${idPrefix}-ghost-body`}
          x1="0.5"
          y1="0"
          x2="0.5"
          y2="1"
        >
          <stop offset="0%" stopColor="#eef4fa" stopOpacity="0.88" />
          <stop offset="50%" stopColor="#9aa6b4" stopOpacity="0.68" />
          <stop offset="86%" stopColor="#586473" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#26303c" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id={`${idPrefix}-ghost-fold`}
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop offset="0%" stopColor="#46515f" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#1b222c" stopOpacity="0.18" />
        </linearGradient>
      </defs>

      <path
        d="M112 20 C91 20 82 38 78 62 C74 82 68 88 50 84 C34 80 18 88 12 104 C22 102 32 106 36 116 C28 128 20 140 16 154 C30 142 44 136 56 138 C64 139 69 144 65 154 C58 164 46 168 38 172 C52 176 64 176 72 184 C68 194 64 202 62 208 C82 206 96 196 108 188 C122 182 140 186 156 198 C160 184 152 172 144 162 C136 150 138 134 148 124 C162 114 178 120 192 136 C192 122 184 112 176 104 C188 96 200 98 210 104 C208 86 196 72 182 70 C166 68 152 80 140 80 C134 78 130 62 126 42 C123 28 119 20 112 20 Z"
        fill={`url(#${idPrefix}-ghost-body)`}
        stroke="#0b0f14"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      <path
        d="M96 78 C92 108 86 134 74 156 C86 144 96 124 102 96 Z"
        fill={`url(#${idPrefix}-ghost-fold)`}
      />
      <path
        d="M124 76 C128 106 132 136 140 164 C128 148 120 120 116 92 Z"
        fill={`url(#${idPrefix}-ghost-fold)`}
      />
      <path
        d="M36 96 C48 94 58 98 66 108 C54 112 44 112 36 116 C32 108 32 102 36 96 Z"
        fill={`url(#${idPrefix}-ghost-fold)`}
      />
      <path
        d="M180 94 C170 98 160 106 154 118 C164 116 174 118 182 124 C180 114 176 104 180 94 Z"
        fill={`url(#${idPrefix}-ghost-fold)`}
      />

      <ellipse cx="99" cy="48" rx="5.5" ry="10.5" fill="#070a0f" />
      <ellipse cx="118" cy="48" rx="5.5" ry="10.5" fill="#070a0f" />
      <ellipse cx="109" cy="69" rx="5" ry="10" fill="#070a0f" />
      <circle cx="99" cy="46" r="1.3" fill="#f2e9c9" opacity="0.65" />
      <circle cx="118" cy="46" r="1.3" fill="#f2e9c9" opacity="0.65" />
    </svg>
  );
}

export function FloatingGhosts() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-[5] overflow-hidden"
    >
      {/* 1. Tattered-shroud ghost swooping visibly left -> right behind content */}
      <div
        className="ghost-roam-ltr absolute top-[14%] left-0"
        style={{ animationDelay: "-2s" }}
      >
        <div className="ghost-sway">
          <TatteredGhostSvg
            idPrefix="roam-main"
            className="h-24 w-24 sm:h-32 sm:w-32 md:h-36 md:w-36"
          />
        </div>
      </div>

      {/* 2. Distant tattered ghost gliding right -> left across lower mist */}
      <div
        className="ghost-roam-rtl absolute bottom-[16%] left-0 opacity-75"
        style={{ animationDelay: "-8s" }}
      >
        <div className="ghost-sway">
          <TatteredGhostSvg
            idPrefix="roam-low"
            className="h-20 w-20 -scale-x-100 sm:h-28 sm:w-28"
          />
        </div>
      </div>

      {/* 3. Smaller pale phantom haunting diagonally across the night sky */}
      <div
        className="ghost-roam-diag absolute top-[54%] left-0 opacity-65"
        style={{ animationDelay: "-12s" }}
      >
        <div className="ghost-sway">
          <TatteredGhostSvg
            idPrefix="roam-far"
            className="h-18 w-18 sm:h-22 sm:w-22"
          />
        </div>
      </div>
    </div>
  );
}
