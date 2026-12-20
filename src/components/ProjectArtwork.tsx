import type { ArtworkVariant } from '../data/projects';

interface ProjectArtworkProps {
  variant: ArtworkVariant;
  className?: string;
}

/**
 * Crisp, zero-pixelation bespoke SVG editorial artwork representing each
 * project's analytical or engineering concept. Strictly abstract — contains
 * no invented metrics or fake screenshot chrome.
 */
export function ProjectArtwork({ variant, className = '' }: ProjectArtworkProps) {
  return (
    <div
      className={`relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#060911] ${className}`}
    >
      {/* Ambient gradient wash */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 75% 20%, rgba(56,189,248,0.18), transparent 62%), radial-gradient(ellipse 65% 65% at 15% 88%, rgba(99,102,241,0.18), transparent 65%)',
        }}
      />

      <svg
        viewBox="0 0 400 225"
        className="relative h-full w-full"
        fill="none"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={`sky-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="55%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#818CF8" />
          </linearGradient>
          <linearGradient id={`fill-${variant}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`vio-${variant}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#818CF8" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.95" />
          </linearGradient>
          <pattern id={`grid-${variant}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M28 0H0V28" stroke="rgba(148,163,184,0.08)" strokeWidth="0.7" />
          </pattern>
        </defs>

        <rect width="400" height="225" fill={`url(#grid-${variant})`} />

        {variant === 'spacex' && (
          <g>
            {/* Orbital horizon arcs */}
            <ellipse cx="200" cy="235" rx="220" ry="62" stroke="rgba(148,163,184,0.22)" strokeWidth="1" />
            <ellipse cx="200" cy="235" rx="165" ry="44" stroke="rgba(56,189,248,0.22)" strokeWidth="1" />
            {/* Landing pad */}
            <circle cx="290" cy="176" r="24" stroke="#38BDF8" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 4" />
            <circle cx="290" cy="176" r="9" stroke="#38BDF8" strokeOpacity="0.8" strokeWidth="1.3" />
            <circle cx="290" cy="176" r="2.5" fill="#38BDF8" />
            {/* Parabolic descent trajectory */}
            <path
              d="M52 170 C 102 42, 224 30, 290 176"
              stroke={`url(#sky-${variant})`}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M52 170 C 102 42, 224 30, 290 176"
              stroke="#38BDF8"
              strokeOpacity="0.16"
              strokeWidth="9"
              strokeLinecap="round"
            />
            {/* Stage markers */}
            <circle cx="110" cy="96" r="3" fill="#818CF8" />
            <circle cx="176" cy="60" r="3.5" fill="#60A5FA" />
            <circle cx="242" cy="84" r="3" fill="#38BDF8" />
            {/* Minimal booster vector */}
            <g transform="translate(274 114) rotate(16)">
              <rect x="-3" y="0" width="6" height="22" rx="2.5" fill="#E2E8F0" fillOpacity="0.92" />
              <path d="M-3 22 L-6 27 M3 22 L6 27" stroke="#38BDF8" strokeWidth="1.4" />
            </g>
          </g>
        )}

        {variant === 'student' && (
          <g>
            {/* Regression scatter cloud + trend plane */}
            <path
              d="M44 176 Q 130 144, 210 108 T 356 44 L356 186 L44 186 Z"
              fill={`url(#fill-${variant})`}
            />
            <path d="M44 176 Q 130 144, 210 108 T 356 44" stroke={`url(#sky-${variant})`} strokeWidth="2.3" />
            {[
              [68, 168], [96, 148], [122, 152], [148, 128], [178, 134], [202, 108],
              [228, 100], [256, 92], [284, 72], [312, 76], [336, 52],
            ].map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="7" fill="#38BDF8" fillOpacity="0.14" />
                <circle cx={x} cy={y} r="2.8" fill={i % 2 === 0 ? '#38BDF8' : '#818CF8'} />
              </g>
            ))}
            <line x1="44" y1="186" x2="356" y2="186" stroke="rgba(148,163,184,0.28)" strokeWidth="1" />
          </g>
        )}

        {variant === 'house' && (
          <g>
            {/* Architectural elevation planes representing valuation features */}
            <polygon points="72,174 148,136 224,174 148,200" stroke="rgba(148,163,184,0.28)" fill="rgba(56,189,248,0.06)" />
            <polygon points="154,142 232,96 310,142 232,178" stroke="#38BDF8" strokeOpacity="0.55" fill="rgba(59,130,246,0.1)" />
            <polygon points="184,104 260,54 336,104 260,140" stroke="#818CF8" strokeOpacity="0.7" fill="rgba(129,140,248,0.12)" />
            <line x1="148" y1="136" x2="148" y2="200" stroke="rgba(56,189,248,0.3)" strokeDasharray="3 3" />
            <line x1="232" y1="96" x2="232" y2="178" stroke="rgba(56,189,248,0.4)" strokeDasharray="3 3" />
            <line x1="260" y1="54" x2="260" y2="140" stroke="rgba(129,140,248,0.45)" strokeDasharray="3 3" />
            <circle cx="260" cy="54" r="4" fill="#38BDF8" />
            <circle cx="232" cy="96" r="3.5" fill="#818CF8" />
            <circle cx="148" cy="136" r="3" fill="#60A5FA" />
          </g>
        )}

        {variant === 'churn' && (
          <g>
            {/* Survival / retention decay curves */}
            <path d="M40 58 C 120 62, 180 96, 260 116 T 360 132" stroke="#38BDF8" strokeWidth="2.3" />
            <path d="M40 70 C 110 88, 160 144, 240 168 T 360 184" stroke="#818CF8" strokeWidth="1.9" strokeDasharray="5 4" />
            <path
              d="M40 58 C 120 62, 180 96, 260 116 T 360 132 L360 190 L40 190 Z"
              fill={`url(#fill-${variant})`}
            />
            {[118, 200, 286].map((x, i) => (
              <g key={x}>
                <line x1={x} y1="44" x2={x} y2="190" stroke="rgba(148,163,184,0.14)" strokeDasharray="2 4" />
                <circle cx={x} cy={[74, 102, 122][i]} r="4" fill="#38BDF8" />
                <circle cx={x} cy={[106, 154, 178][i]} r="3.5" fill="#818CF8" />
              </g>
            ))}
          </g>
        )}

        {variant === 'diabetes' && (
          <g>
            {/* Smooth classification decision boundary & pulse */}
            <ellipse cx="200" cy="112" rx="126" ry="66" stroke="rgba(56,189,248,0.22)" strokeWidth="1.1" />
            <ellipse cx="200" cy="112" rx="84" ry="44" stroke="rgba(129,140,248,0.34)" strokeWidth="1.1" strokeDasharray="4 4" />
            <path
              d="M36 116 H112 L134 116 L150 76 L168 156 L186 58 L206 144 L224 102 L244 116 H364"
              stroke={`url(#sky-${variant})`}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="186" cy="58" r="4" fill="#38BDF8" />
            <circle cx="168" cy="156" r="3.5" fill="#818CF8" />
          </g>
        )}

        {variant === 'netflix' && (
          <g>
            {/* Abstract catalog distribution bars */}
            {[36, 62, 48, 86, 72, 118, 94, 146, 128, 162, 112, 82].map((h, i) => {
              const x = 52 + i * 26;
              return (
                <g key={i}>
                  <rect
                    x={x}
                    y={192 - h * 0.78}
                    width="15"
                    height={h * 0.78}
                    rx="4"
                    fill={i === 9 ? '#38BDF8' : i % 3 === 0 ? '#6366F1' : '#2563EB'}
                    fillOpacity={i === 9 ? 0.92 : 0.45 + (i % 4) * 0.1}
                  />
                </g>
              );
            })}
            <path
              d="M59 162 C 118 142, 180 112, 240 88 T 346 116"
              stroke="#E2E8F0"
              strokeOpacity="0.6"
              strokeWidth="1.4"
            />
          </g>
        )}

        {variant === 'retail' && (
          <g>
            {/* Time-series ribbons with confidence cone */}
            <path
              d="M42 152 Q 112 118, 178 128 T 288 86 L364 56 L364 128 L288 124 Q 190 156, 112 158 L42 172 Z"
              fill={`url(#fill-${variant})`}
            />
            <path d="M42 158 Q 112 126, 178 134 T 288 98" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M288 98 L364 78" stroke="#818CF8" strokeWidth="2.4" strokeDasharray="6 5" strokeLinecap="round" />
            <line x1="288" y1="34" x2="288" y2="196" stroke="rgba(226,232,240,0.22)" strokeDasharray="3 4" />
            <circle cx="288" cy="98" r="5" fill="#38BDF8" />
            <circle cx="288" cy="98" r="10" stroke="#38BDF8" strokeOpacity="0.35" />
          </g>
        )}

        {variant === 'resume' && (
          <g>
            {/* Layered isometric optical document scan planes */}
            <g transform="translate(0 6)">
              <rect x="96" y="48" width="128" height="148" rx="12" transform="skewY(-6) translate(0 26)" fill="rgba(15,23,42,0.75)" stroke="rgba(148,163,184,0.25)" />
              <rect x="136" y="34" width="136" height="154" rx="12" fill="rgba(15,23,42,0.86)" stroke="#38BDF8" strokeOpacity="0.45" />
              <rect x="158" y="60" width="54" height="7" rx="3.5" fill="#38BDF8" fillOpacity="0.82" />
              <rect x="158" y="79" width="90" height="4.5" rx="2.2" fill="rgba(148,163,184,0.45)" />
              <rect x="158" y="92" width="76" height="4.5" rx="2.2" fill="rgba(148,163,184,0.35)" />
              <rect x="158" y="114" width="88" height="4.5" rx="2.2" fill="rgba(129,140,248,0.55)" />
              <rect x="158" y="127" width="64" height="4.5" rx="2.2" fill="rgba(148,163,184,0.35)" />
              <rect x="158" y="148" width="42" height="14" rx="7" fill="rgba(56,189,248,0.18)" stroke="#38BDF8" strokeOpacity="0.55" />
              {/* Optical scan beam */}
              <line x1="112" y1="108" x2="298" y2="108" stroke={`url(#sky-${variant})`} strokeWidth="2" />
              <rect x="112" y="96" width="186" height="12" fill="url(#fill-resume)" />
            </g>
          </g>
        )}

        {variant === 'stylelens' && (
          <g>
            {/* Sculptural glass prism + refraction light field */}
            <polygon points="200,32 292,168 108,168" fill="rgba(99,102,241,0.12)" stroke={`url(#sky-${variant})`} strokeWidth="1.8" />
            <polygon points="200,62 260,154 140,154" fill="rgba(56,189,248,0.08)" stroke="rgba(226,232,240,0.35)" strokeWidth="1" />
            <path d="M54 128 L164 114" stroke="rgba(226,232,240,0.65)" strokeWidth="1.6" />
            <path d="M236 114 L348 84" stroke="#38BDF8" strokeWidth="1.8" />
            <path d="M238 122 L352 122" stroke="#60A5FA" strokeWidth="1.6" />
            <path d="M242 132 L346 164" stroke="#818CF8" strokeWidth="1.8" />
            <circle cx="200" cy="118" r="24" stroke="rgba(56,189,248,0.4)" strokeWidth="1.1" strokeDasharray="3 3" />
          </g>
        )}

        {variant === 'fraud' && (
          <g>
            {/* Network constellation with single highlighted anomaly node */}
            {[
              [82, 74, 154, 108], [82, 74, 128, 158], [154, 108, 224, 62],
              [154, 108, 242, 148], [224, 62, 314, 96], [242, 148, 314, 96],
              [128, 158, 242, 148], [242, 148, 304, 174], [154, 108, 128, 158],
            ].map(([x1, y1, x2, y2], idx) => (
              <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(148,163,184,0.22)" strokeWidth="1.1" />
            ))}
            {[
              [82, 74], [154, 108], [128, 158], [224, 62], [314, 96], [304, 174],
            ].map(([x, y], idx) => (
              <circle key={idx} cx={x} cy={y} r="4.5" fill="rgba(148,163,184,0.65)" />
            ))}
            <circle cx="242" cy="148" r="24" fill="rgba(56,189,248,0.12)" stroke="#38BDF8" strokeOpacity="0.45" strokeDasharray="3 3" />
            <circle cx="242" cy="148" r="10" fill="rgba(56,189,248,0.26)" stroke="#38BDF8" strokeWidth="1.5" />
            <circle cx="242" cy="148" r="4" fill="#E0F2FE" />
          </g>
        )}

        {variant === 'maintenance' && (
          <g>
            {/* Concentric industrial sensor rings + vibration waveform */}
            <circle cx="132" cy="112" r="56" stroke="rgba(56,189,248,0.22)" strokeWidth="1" />
            <circle cx="132" cy="112" r="38" stroke="rgba(129,140,248,0.34)" strokeWidth="1.4" strokeDasharray="10 6" />
            <circle cx="132" cy="112" r="18" fill="rgba(56,189,248,0.14)" stroke="#38BDF8" strokeWidth="1.5" />
            <path
              d="M210 112 H234 L244 82 L256 142 L268 70 L282 148 L294 96 L306 122 L318 112 H356"
              stroke={`url(#sky-${variant})`}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {variant === 'segmentation' && (
          <g>
            {/* Three clean K-Means cluster halos */}
            <circle cx="116" cy="134" r="44" fill="rgba(56,189,248,0.09)" stroke="rgba(56,189,248,0.32)" strokeDasharray="3 4" />
            <circle cx="222" cy="78" r="40" fill="rgba(129,140,248,0.11)" stroke="rgba(129,140,248,0.36)" strokeDasharray="3 4" />
            <circle cx="300" cy="144" r="36" fill="rgba(59,130,246,0.1)" stroke="rgba(59,130,246,0.34)" strokeDasharray="3 4" />
            {[[102, 126], [122, 118], [134, 146], [96, 150], [116, 134]].map(([x, y], i) => (
              <circle key={`a-${i}`} cx={x} cy={y} r={i === 4 ? 4.5 : 2.7} fill="#38BDF8" />
            ))}
            {[[208, 66], [234, 62], [238, 88], [202, 92], [222, 78]].map(([x, y], i) => (
              <circle key={`b-${i}`} cx={x} cy={y} r={i === 4 ? 4.5 : 2.7} fill="#818CF8" />
            ))}
            {[[286, 136], [312, 132], [314, 158], [292, 160], [300, 144]].map(([x, y], i) => (
              <circle key={`c-${i}`} cx={x} cy={y} r={i === 4 ? 4.5 : 2.7} fill="#60A5FA" />
            ))}
          </g>
        )}

        {variant === 'sentiment' && (
          <g>
            {/* Mirrored NLP acoustic/sentiment wave bars */}
            {Array.from({ length: 24 }, (_, i) => {
              const x = 58 + i * 12;
              const amp = Math.sin(i * 0.42) * 28 + Math.cos(i * 0.19) * 24;
              const h = Math.max(10, Math.abs(amp));
              return (
                <rect
                  key={i}
                  x={x}
                  y={112 - h / 2}
                  width="5.5"
                  height={h}
                  rx="2.75"
                  fill={i < 12 ? '#38BDF8' : '#818CF8'}
                  fillOpacity={0.35 + (h / 56) * 0.6}
                />
              );
            })}
            <line x1="42" y1="112" x2="358" y2="112" stroke="rgba(226,232,240,0.22)" strokeWidth="1" />
          </g>
        )}

        {variant === 'abtest' && (
          <g>
            {/* Dual Gaussian distribution curves (Variant A vs B) */}
            <path
              d="M40 176 C 98 176, 118 54, 168 54 C 218 54, 238 176, 296 176"
              stroke="rgba(148,163,184,0.65)"
              strokeWidth="2"
              fill="rgba(148,163,184,0.08)"
            />
            <path
              d="M104 176 C 162 176, 182 48, 232 48 C 282 48, 302 176, 360 176"
              stroke={`url(#sky-${variant})`}
              strokeWidth="2.4"
              fill={`url(#fill-${variant})`}
            />
            <line x1="168" y1="44" x2="168" y2="180" stroke="rgba(148,163,184,0.32)" strokeDasharray="3 4" />
            <line x1="232" y1="40" x2="232" y2="180" stroke="rgba(56,189,248,0.5)" strokeDasharray="3 4" />
          </g>
        )}

        {variant === 'social' && (
          <g>
            {/* Radiating engagement rings */}
            {[34, 58, 82, 108].map((r, i) => (
              <circle
                key={r}
                cx="200"
                cy="112"
                r={r}
                stroke={i % 2 === 0 ? '#38BDF8' : '#818CF8'}
                strokeOpacity={0.55 - i * 0.11}
                strokeWidth={i === 1 ? 1.8 : 1.1}
                strokeDasharray={i === 2 ? '6 6' : undefined}
              />
            ))}
            <circle cx="200" cy="112" r="9" fill="#38BDF8" />
            <circle cx="258" cy="112" r="4.5" fill="#818CF8" />
            <circle cx="142" cy="70" r="4.5" fill="#60A5FA" />
            <circle cx="268" cy="156" r="4" fill="#38BDF8" />
          </g>
        )}

        {variant === 'finance' && (
          <g>
            {/* Layered stacked cashflow wave geometry */}
            <path d="M36 168 Q 120 120, 200 132 T 364 80 L364 200 L36 200 Z" fill="rgba(59,130,246,0.16)" />
            <path d="M36 182 Q 130 144, 210 156 T 364 114 L364 200 L36 200 Z" fill="rgba(129,140,248,0.18)" />
            <path d="M36 168 Q 120 120, 200 132 T 364 80" stroke={`url(#vio-${variant})`} strokeWidth="2.4" />
            <path d="M36 182 Q 130 144, 210 156 T 364 114" stroke="#818CF8" strokeOpacity="0.65" strokeWidth="1.6" />
            <circle cx="200" cy="132" r="4" fill="#38BDF8" />
            <circle cx="312" cy="96" r="4" fill="#818CF8" />
          </g>
        )}
      </svg>
    </div>
  );
}
