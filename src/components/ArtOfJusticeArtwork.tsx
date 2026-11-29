import React from 'react';

export type JusticeArtworkVariant =
  | 'justice-scales'
  | 'courthouse-portico'
  | 'statute-codex'
  | 'regulatory-pillars'
  | 'constitutional-quill'
  | 'chambers-seal';

interface ArtOfJusticeArtworkProps {
  variant: JusticeArtworkVariant;
  title?: string;
}

export const ARTWORK_CAPTIONS: Record<JusticeArtworkVariant, string> = {
  'justice-scales': 'The Art of Justice · Equilibrium & Public Law',
  'courthouse-portico': 'The Art of Justice · Institutional Portico',
  'statute-codex': 'The Art of Justice · Statutory Codex',
  'regulatory-pillars': 'The Art of Justice · Civic & Sectoral Pillars',
  'constitutional-quill': 'The Art of Justice · Public Illumination',
  'chambers-seal': 'The Art of Justice · New Delhi Chambers',
};

export const ArtOfJusticeArtwork: React.FC<ArtOfJusticeArtworkProps> = ({
  variant,
  title,
}) => {
  const ariaTitle = title || ARTWORK_CAPTIONS[variant];

  return (
    <div className="relative w-full aspect-[4/3] bg-[#0F2C33] overflow-hidden select-none">
      {/* Subtle CSS atmospheric depth & warm gold radial lighting */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(181, 138, 74, 0.14) 0%, rgba(21, 59, 67, 0.55) 48%, rgba(11, 32, 37, 0.96) 100%)',
        }}
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 480 360"
        className="relative w-full h-full"
        role="img"
        aria-label={ariaTitle}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="goldStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D6B072" />
            <stop offset="50%" stopColor="#B58A4A" />
            <stop offset="100%" stopColor="#8E6831" />
          </linearGradient>
          <linearGradient id="goldSoft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#B58A4A" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#B58A4A" stopOpacity="0.04" />
          </linearGradient>
          <radialGradient id="amberHalo" cx="50%" cy="45%" r="45%">
            <stop offset="0%" stopColor="#B58A4A" stopOpacity="0.22" />
            <stop offset="65%" stopColor="#B58A4A" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#153B43" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Shared Architectural Frame & Measurement Grid */}
        <g aria-hidden="true">
          <rect
            x="20"
            y="20"
            width="440"
            height="320"
            fill="none"
            stroke="#B58A4A"
            strokeOpacity="0.22"
            strokeWidth="0.9"
          />
          <rect
            x="26"
            y="26"
            width="428"
            height="308"
            fill="none"
            stroke="#B58A4A"
            strokeOpacity="0.1"
            strokeWidth="0.75"
          />
          {/* Corner architectural ticks */}
          <path
            d="M20 34h14M34 20v14M446 20v14M446 34h14M20 326h14M34 326v14M446 326v14M446 326h14"
            stroke="#B58A4A"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          {/* Subtle central axis */}
          <line
            x1="240"
            y1="26"
            x2="240"
            y2="334"
            stroke="#B58A4A"
            strokeOpacity="0.12"
            strokeDasharray="3 5"
            strokeWidth="0.8"
          />
          <line
            x1="26"
            y1="286"
            x2="454"
            y2="286"
            stroke="#B58A4A"
            strokeOpacity="0.16"
            strokeWidth="0.8"
          />
          <circle cx="240" cy="164" r="118" fill="url(#amberHalo)" />
        </g>

        {/* Variant 1: Home — Abstract Scales of Justice & Classical Equilibrium */}
        {variant === 'justice-scales' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Concentric celestial / constitutional geometry */}
            <circle
              cx="240"
              cy="168"
              r="112"
              stroke="#B58A4A"
              strokeOpacity="0.22"
              strokeWidth="0.9"
            />
            <circle
              cx="240"
              cy="168"
              r="94"
              stroke="#B58A4A"
              strokeOpacity="0.35"
              strokeDasharray="2 6"
              strokeWidth="0.9"
            />
            <path
              d="M96 286 A144 144 0 0 1 384 286"
              stroke="#B58A4A"
              strokeOpacity="0.2"
              strokeWidth="0.9"
            />

            {/* Subtle background courthouse columns */}
            <g stroke="#B58A4A" strokeOpacity="0.14" strokeWidth="0.9">
              <line x1="120" y1="92" x2="120" y2="286" />
              <line x1="138" y1="92" x2="138" y2="286" />
              <line x1="342" y1="92" x2="342" y2="286" />
              <line x1="360" y1="92" x2="360" y2="286" />
              <path d="M108 92h264" />
            </g>

            {/* Stepped classical pedestal */}
            <path
              d="M196 286h88M206 276h68M216 266h48"
              stroke="url(#goldStroke)"
              strokeWidth="1.4"
            />
            <rect
              x="222"
              y="266"
              width="36"
              height="10"
              fill="url(#goldSoft)"
              stroke="url(#goldStroke)"
              strokeWidth="1.1"
            />

            {/* Central Balance Pillar & Finial */}
            <line
              x1="240"
              y1="80"
              x2="240"
              y2="266"
              stroke="url(#goldStroke)"
              strokeWidth="1.75"
            />
            <polygon
              points="240,66 247,76 240,86 233,76"
              stroke="url(#goldStroke)"
              strokeWidth="1.2"
              fill="#153B43"
            />

            {/* Crossbeam with geometric counter-arcs */}
            <path
              d="M132 114 Q186 100 240 108 Q294 100 348 114"
              stroke="url(#goldStroke)"
              strokeWidth="1.6"
            />
            <line
              x1="132"
              y1="114"
              x2="348"
              y2="114"
              stroke="#B58A4A"
              strokeOpacity="0.32"
              strokeWidth="0.9"
            />
            <circle cx="132" cy="114" r="3" fill="#B58A4A" />
            <circle cx="348" cy="114" r="3" fill="#B58A4A" />

            {/* Left Scale Pan */}
            <line x1="132" y1="114" x2="104" y2="202" stroke="url(#goldStroke)" strokeWidth="1.15" />
            <line x1="132" y1="114" x2="160" y2="202" stroke="url(#goldStroke)" strokeWidth="1.15" />
            <line x1="132" y1="114" x2="132" y2="202" stroke="#B58A4A" strokeOpacity="0.45" strokeWidth="0.9" />
            <path
              d="M98 202h68c-4 18-17 28-34 28s-30-10-34-28z"
              fill="url(#goldSoft)"
              stroke="url(#goldStroke)"
              strokeWidth="1.4"
            />

            {/* Right Scale Pan */}
            <line x1="348" y1="114" x2="320" y2="202" stroke="url(#goldStroke)" strokeWidth="1.15" />
            <line x1="348" y1="114" x2="376" y2="202" stroke="url(#goldStroke)" strokeWidth="1.15" />
            <line x1="348" y1="114" x2="348" y2="202" stroke="#B58A4A" strokeOpacity="0.45" strokeWidth="0.9" />
            <path
              d="M314 202h68c-4 18-17 28-34 28s-30-10-34-28z"
              fill="url(#goldSoft)"
              stroke="url(#goldStroke)"
              strokeWidth="1.4"
            />
          </g>
        )}

        {/* Variant 2: About — Geometric Courthouse Portico & Colonnade */}
        {variant === 'courthouse-portico' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Background dome arc */}
            <path
              d="M150 124 A90 90 0 0 1 330 124"
              stroke="#B58A4A"
              strokeOpacity="0.28"
              strokeWidth="1.1"
            />
            <path
              d="M172 124 A68 68 0 0 1 308 124"
              stroke="#B58A4A"
              strokeOpacity="0.18"
              strokeDasharray="3 5"
              strokeWidth="0.9"
            />
            <line x1="240" y1="42" x2="240" y2="70" stroke="url(#goldStroke)" strokeWidth="1.3" />

            {/* Classical Triangular Pediment */}
            <polygon
              points="100,132 240,70 380,132"
              fill="url(#goldSoft)"
              stroke="url(#goldStroke)"
              strokeWidth="1.5"
            />
            <polygon
              points="126,126 240,80 354,126"
              stroke="#B58A4A"
              strokeOpacity="0.45"
              strokeWidth="0.9"
            />
            <circle cx="240" cy="108" r="10" stroke="url(#goldStroke)" strokeWidth="1.1" />

            {/* Entablature */}
            <rect
              x="108"
              y="132"
              width="264"
              height="14"
              stroke="url(#goldStroke)"
              strokeWidth="1.2"
            />

            {/* Six Fluted Courthouse Columns */}
            {[128, 172, 216, 264, 308, 352].map((cx) => (
              <g key={cx}>
                <rect
                  x={cx - 8}
                  y="146"
                  width="16"
                  height="6"
                  stroke="url(#goldStroke)"
                  strokeWidth="1"
                />
                <line x1={cx - 5} y1="152" x2={cx - 5} y2="262" stroke="url(#goldStroke)" strokeWidth="1.1" />
                <line x1={cx} y1="152" x2={cx} y2="262" stroke="#B58A4A" strokeOpacity="0.35" strokeWidth="0.8" />
                <line x1={cx + 5} y1="152" x2={cx + 5} y2="262" stroke="url(#goldStroke)" strokeWidth="1.1" />
                <rect
                  x={cx - 8}
                  y="262"
                  width="16"
                  height="6"
                  stroke="url(#goldStroke)"
                  strokeWidth="1"
                />
              </g>
            ))}

            {/* Three Stepped Plinth Levels */}
            <line x1="94" y1="268" x2="386" y2="268" stroke="url(#goldStroke)" strokeWidth="1.3" />
            <line x1="84" y1="277" x2="396" y2="277" stroke="url(#goldStroke)" strokeWidth="1.2" />
            <line x1="74" y1="286" x2="406" y2="286" stroke="url(#goldStroke)" strokeWidth="1.4" />
          </g>
        )}

        {/* Variant 3: Practice Areas — The Statutory Codex & Equilibrium */}
        {variant === 'statute-codex' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            <circle
              cx="240"
              cy="170"
              r="106"
              stroke="#B58A4A"
              strokeOpacity="0.22"
              strokeWidth="0.9"
            />
            <circle
              cx="240"
              cy="170"
              r="78"
              stroke="#B58A4A"
              strokeOpacity="0.35"
              strokeDasharray="2 5"
              strokeWidth="0.9"
            />

            {/* Open Statutory Codex */}
            <path
              d="M114 116 C158 104, 202 108, 240 128 C278 108, 322 104, 366 116 L366 254 C322 242, 278 246, 240 264 C202 246, 158 242, 114 254 Z"
              fill="url(#goldSoft)"
              stroke="url(#goldStroke)"
              strokeWidth="1.5"
            />
            <path
              d="M126 128 C164 118, 204 122, 240 138 C276 122, 316 118, 354 128"
              stroke="#B58A4A"
              strokeOpacity="0.45"
              strokeWidth="0.9"
            />
            <line x1="240" y1="128" x2="240" y2="264" stroke="url(#goldStroke)" strokeWidth="1.4" />

            {/* Geometric Legal Clause Lines */}
            {[152, 170, 188, 206, 224].map((y, idx) => (
              <g key={y} stroke="#B58A4A" strokeOpacity={idx === 0 ? 0.75 : 0.4} strokeWidth="1">
                <line x1="142" y1={y} x2="220" y2={y + 4} />
                <line x1="260" y1={y + 4} x2="338" y2={y} />
              </g>
            ))}

            {/* Floating Equilibrium Seal above Codex */}
            <line x1="240" y1="54" x2="240" y2="104" stroke="url(#goldStroke)" strokeWidth="1.2" />
            <line x1="204" y1="74" x2="276" y2="74" stroke="url(#goldStroke)" strokeWidth="1.3" />
            <path d="M204 74l-12 24h24l-12-24z" stroke="url(#goldStroke)" strokeWidth="1" />
            <path d="M276 74l-12 24h24l-12-24z" stroke="url(#goldStroke)" strokeWidth="1" />
          </g>
        )}

        {/* Variant 4: Sectors — Civic & Regulatory Arcade Pillars */}
        {variant === 'regulatory-pillars' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Horizon and Geometric Lattice */}
            <path
              d="M72 286h336"
              stroke="url(#goldStroke)"
              strokeWidth="1.4"
            />
            <path
              d="M90 108h300"
              stroke="url(#goldStroke)"
              strokeWidth="1.3"
            />
            <path
              d="M90 96h300"
              stroke="#B58A4A"
              strokeOpacity="0.4"
              strokeWidth="0.9"
            />

            {/* Five Interlocking Sectoral Arches */}
            {[114, 177, 240, 303, 366].map((cx, i) => (
              <g key={cx}>
                <path
                  d={`M${cx - 24} 286 V176 A24 24 0 0 1 ${cx + 24} 176 V286`}
                  fill={i === 2 ? 'url(#goldSoft)' : 'none'}
                  stroke="url(#goldStroke)"
                  strokeWidth={i === 2 ? '1.5' : '1.15'}
                />
                <circle
                  cx={cx}
                  cy="144"
                  r="6"
                  stroke="#B58A4A"
                  strokeOpacity={i === 2 ? '0.85' : '0.45'}
                  strokeWidth="1"
                />
              </g>
            ))}

            {/* Upper Geometric Capstone Triangle */}
            <polygon
              points="180,96 240,56 300,96"
              fill="url(#goldSoft)"
              stroke="url(#goldStroke)"
              strokeWidth="1.3"
            />
            <circle cx="240" cy="78" r="5" fill="#B58A4A" />
          </g>
        )}

        {/* Variant 5: Insights — Public Illumination & Constitutional Quill */}
        {variant === 'constitutional-quill' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Radiating Horizon Arcs */}
            {[56, 86, 118].map((r, idx) => (
              <path
                key={r}
                d={`M${240 - r} 236 A${r} ${r} 0 0 1 ${240 + r} 236`}
                stroke="#B58A4A"
                strokeOpacity={0.45 - idx * 0.12}
                strokeWidth="1"
              />
            ))}

            {/* Editorial Folio Sheet */}
            <rect
              x="148"
              y="72"
              width="184"
              height="214"
              fill="url(#goldSoft)"
              stroke="url(#goldStroke)"
              strokeWidth="1.4"
            />
            <line x1="176" y1="108" x2="304" y2="108" stroke="url(#goldStroke)" strokeWidth="1.2" />
            {[132, 150, 168, 186, 204].map((y) => (
              <line
                key={y}
                x1="176"
                y1={y}
                x2="282"
                y2={y}
                stroke="#B58A4A"
                strokeOpacity="0.4"
                strokeWidth="0.95"
              />
            ))}

            {/* Geometric Fountain Nib / Quill Overlay */}
            <g transform="translate(268, 198) rotate(-32)">
              <polygon
                points="0,-54 18,12 0,34 -18,12"
                fill="#153B43"
                stroke="url(#goldStroke)"
                strokeWidth="1.4"
              />
              <line x1="0" y1="-54" x2="0" y2="-10" stroke="url(#goldStroke)" strokeWidth="1.1" />
              <circle cx="0" cy="-8" r="3" fill="#B58A4A" />
            </g>
          </g>
        )}

        {/* Variant 6: Contact — New Delhi Chambers Compass & Sanctuary Arch */}
        {variant === 'chambers-seal' && (
          <g fill="none" strokeLinecap="round" strokeLinejoin="round">
            {/* Compass Rings */}
            <circle cx="240" cy="176" r="108" stroke="#B58A4A" strokeOpacity="0.25" strokeWidth="1" />
            <circle
              cx="240"
              cy="176"
              r="86"
              stroke="#B58A4A"
              strokeOpacity="0.4"
              strokeDasharray="3 5"
              strokeWidth="0.95"
            />

            {/* Sanctuary Arch */}
            <path
              d="M180 286 V154 A60 60 0 0 1 300 154 V286"
              fill="url(#goldSoft)"
              stroke="url(#goldStroke)"
              strokeWidth="1.5"
            />
            <path
              d="M196 286 V158 A44 44 0 0 1 284 158 V286"
              stroke="#B58A4A"
              strokeOpacity="0.45"
              strokeWidth="0.9"
            />

            {/* Inner Equilibrium Star / Cardinal Points */}
            <line x1="120" y1="176" x2="360" y2="176" stroke="#B58A4A" strokeOpacity="0.28" strokeWidth="0.9" />
            <polygon
              points="240,124 252,164 292,176 252,188 240,228 228,188 188,176 228,164"
              fill="#153B43"
              stroke="url(#goldStroke)"
              strokeWidth="1.35"
            />
            <circle cx="240" cy="176" r="6" fill="#B58A4A" />
            <line x1="154" y1="286" x2="326" y2="286" stroke="url(#goldStroke)" strokeWidth="1.4" />
          </g>
        )}
      </svg>
    </div>
  );
};
