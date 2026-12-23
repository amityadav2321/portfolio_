export function ArchitecturalFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-obsidian"
    >
      {/* Subtle electric-blue atmospheric light wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(52% 48% at 72% 44%, rgba(47,123,255,0.16), rgba(47,123,255,0.03) 48%, transparent 72%), radial-gradient(38% 38% at 22% 78%, rgba(47,123,255,0.06), transparent 70%)",
        }}
      />

      {/* Isometric architectural SVG monolith fallback */}
      <svg
        className="absolute right-[-12%] top-1/2 h-[78vh] w-[78vh] max-w-none -translate-y-1/2 opacity-55 sm:right-[-4%] lg:right-[3%]"
        viewBox="0 0 600 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="slabTop" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1b263b" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#0b0e14" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id="coreLine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5da0ff" stopOpacity="0" />
            <stop offset="50%" stopColor="#5da0ff" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#2f7bff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Subtle orbital crosshair */}
        <circle cx="300" cy="300" r="215" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 6" />
        <circle cx="300" cy="300" r="158" stroke="rgba(47,123,255,0.16)" />

        {/* Layered isometric slabs */}
        {[120, 72, 24, -24, -72].map((offsetY, index) => {
          const isAccent = index === 2;
          return (
            <g key={offsetY} transform={`translate(0 ${offsetY})`}>
              <polygon
                points="300,220 440,280 300,340 160,280"
                fill="url(#slabTop)"
                stroke={isAccent ? "rgba(93,160,255,0.65)" : "rgba(255,255,255,0.12)"}
                strokeWidth={isAccent ? "1.4" : "1"}
              />
              <polygon
                points="160,280 300,340 300,356 160,296"
                fill="#07090e"
                stroke="rgba(255,255,255,0.08)"
              />
              <polygon
                points="440,280 300,340 300,356 440,296"
                fill="#0c111a"
                stroke={isAccent ? "rgba(47,123,255,0.45)" : "rgba(255,255,255,0.09)"}
              />
            </g>
          );
        })}

        {/* Vertical energy spine */}
        <line x1="300" y1="88" x2="300" y2="512" stroke="url(#coreLine)" strokeWidth="2" />
      </svg>
    </div>
  );
}
