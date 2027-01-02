import type { ArtworkVariant } from '../data/projects';

export type CoverMode = 'photo' | 'illustration' | 'logo-showcase' | 'vector';

interface ProjectArtworkProps {
  variant: ArtworkVariant;
  coverImage?: string;
  coverMode?: CoverMode;
  brandAccent?: string;
  brandLabel?: string;
  brandTagline?: string;
  alt?: string;
  className?: string;
}

const VARIANT_PALETTES: Record<ArtworkVariant, { bg: string; a: string; b: string; glow: string }> = {
  lms: { bg: '#071a12', a: '#22c55e', b: '#eab308', glow: 'rgba(34,197,94,0.28)' },
  clientflow: { bg: '#071321', a: '#38bdf8', b: '#2563eb', glow: 'rgba(56,189,248,0.28)' },
  strikear: { bg: '#0b0906', a: '#facc15', b: '#f97316', glow: 'rgba(250,204,21,0.24)' },
  war: { bg: '#11140c', a: '#a3a86a', b: '#d6b65d', glow: 'rgba(163,168,106,0.28)' },
  drive: { bg: '#0d0c09', a: '#eab308', b: '#e2e8f0', glow: 'rgba(212,168,79,0.26)' },
  orbitverse: { bg: '#060812', a: '#e5a94c', b: '#6366f1', glow: 'rgba(229,169,76,0.26)' },
  weather: { bg: '#08142b', a: '#60a5fa', b: '#38bdf8', glow: 'rgba(59,130,246,0.3)' },
  dailypro: { bg: '#07161a', a: '#22d3ee', b: '#10b981', glow: 'rgba(16,185,129,0.26)' },
  arcade: { bg: '#080e1a', a: '#06b6d4', b: '#facc15', glow: 'rgba(6,182,212,0.28)' },
  mobeenverse: { bg: '#090b1d', a: '#818cf8', b: '#38bdf8', glow: 'rgba(129,140,248,0.28)' },
  snapqr: { bg: '#061918', a: '#2dd4bf', b: '#14b8a6', glow: 'rgba(20,184,166,0.28)' },
  clientora: { bg: '#091124', a: '#60a5fa', b: '#818cf8', glow: 'rgba(59,130,246,0.26)' },
  launchpad: { bg: '#110d21', a: '#a78bfa', b: '#38bdf8', glow: 'rgba(139,92,246,0.28)' },
  spacex: { bg: '#060a14', a: '#38bdf8', b: '#94a3b8', glow: 'rgba(56,189,248,0.24)' },
  airquality: { bg: '#06181a', a: '#34d399', b: '#38bdf8', glow: 'rgba(52,211,153,0.24)' },
  segmentation: { bg: '#130b1f', a: '#c084fc', b: '#60a5fa', glow: 'rgba(192,132,252,0.24)' },
  attrition: { bg: '#1a0c16', a: '#fb7185', b: '#a78bfa', glow: 'rgba(251,113,133,0.22)' },
  abtest: { bg: '#071422', a: '#38bdf8', b: '#818cf8', glow: 'rgba(56,189,248,0.24)' },
  fraud: { bg: '#1a0c10', a: '#f43f5e', b: '#fb923c', glow: 'rgba(244,63,94,0.22)' },
  finance: { bg: '#071912', a: '#10b981', b: '#2dd4bf', glow: 'rgba(16,185,129,0.24)' },
  social: { bg: '#120a24', a: '#a78bfa', b: '#f472b6', glow: 'rgba(167,139,250,0.24)' },
  sentiment: { bg: '#150d20', a: '#e879f9', b: '#818cf8', glow: 'rgba(232,121,249,0.22)' },
  maintenance: { bg: '#171108', a: '#f59e0b', b: '#38bdf8', glow: 'rgba(245,158,11,0.24)' },
  retail: { bg: '#081524', a: '#3b82f6', b: '#22d3ee', glow: 'rgba(59,130,246,0.24)' },
  netflix: { bg: '#19080b', a: '#ef4444', b: '#f97316', glow: 'rgba(239,68,68,0.24)' },
  diabetes: { bg: '#07171f', a: '#22d3ee', b: '#818cf8', glow: 'rgba(34,211,238,0.22)' },
  churn: { bg: '#140c21', a: '#a855f7', b: '#fb7185', glow: 'rgba(168,85,247,0.22)' },
  house: { bg: '#0c151f', a: '#38bdf8', b: '#34d399', glow: 'rgba(56,189,248,0.22)' },
  student: { bg: '#0d1424', a: '#60a5fa', b: '#facc15', glow: 'rgba(96,165,250,0.24)' },
  resume: { bg: '#0d1024', a: '#818cf8', b: '#2dd4bf', glow: 'rgba(129,140,248,0.24)' },
  stylelens: { bg: '#1a0d1d', a: '#f472b6', b: '#a78bfa', glow: 'rgba(244,114,182,0.24)' },
  wrestling: { bg: '#170907', a: '#f97316', b: '#facc15', glow: 'rgba(249,115,22,0.28)' },
  lostworld: { bg: '#061711', a: '#22c55e', b: '#38bdf8', glow: 'rgba(34,197,94,0.26)' },
  careerpilot: { bg: '#100b22', a: '#a78bfa', b: '#22d3ee', glow: 'rgba(167,139,250,0.28)' },
  nooretilawat: { bg: '#04241d', a: '#e2c273', b: '#10b981', glow: 'rgba(226,194,115,0.28)' },
  mireva: { bg: '#0b0b0d', a: '#d4ae60', b: '#f5efe6', glow: 'rgba(212,174,96,0.32)' },
  zunivo: { bg: '#080b12', a: '#60a5fa', b: '#cbd5e1', glow: 'rgba(59,130,246,0.32)' },
  buildora: { bg: '#0c1314', a: '#2dd4bf', b: '#d95d39', glow: 'rgba(13,110,110,0.34)' },
  velora: { bg: '#141615', a: '#0f6b4e', b: '#c8a96a', glow: 'rgba(15,107,78,0.34)' },
  mobeenstudio: { bg: '#0b0d12', a: '#f59e0b', b: '#14b8a6', glow: 'rgba(245,158,11,0.34)' },
};

/**
 * Renders every project's OWN distinct visual identity:
 * - 'photo': genuine full-bleed project artwork / campus banner
 * - 'illustration': genuine vector product illustration
 * - 'logo-showcase': genuine project logo / app icon centered on a bespoke dark studio plate
 * - 'vector': color-coded, domain-specific analytical visual unique to each ML/Data Science project
 *
 * Strictly zero fallback to Mobeen Strike AR artwork for any other project.
 */
export function ProjectArtwork({
  variant,
  coverImage,
  coverMode = 'vector',
  brandAccent,
  brandLabel,
  brandTagline,
  alt = '',
  className = '',
}: ProjectArtworkProps) {
  const pal = VARIANT_PALETTES[variant];
  const accent = brandAccent || pal.a;

  if (coverImage && coverMode === 'photo') {
    return (
      <div
        className={`relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] ${className}`}
        style={{ backgroundColor: pal.bg }}
      >
        <img
          src={coverImage}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  if (coverImage && coverMode === 'illustration') {
    return (
      <div
        className={`relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] p-3 ${className}`}
        style={{
          background: `radial-gradient(ellipse 90% 80% at 50% 15%, ${pal.glow}, transparent 72%), ${pal.bg}`,
        }}
      >
        <img
          src={coverImage}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.45)]"
        />
      </div>
    );
  }

  if (coverImage && coverMode === 'logo-showcase') {
    return (
      <div
        className={`relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border-subtle)] ${className}`}
        style={{
          background: `radial-gradient(ellipse 75% 75% at 50% 42%, ${pal.glow}, transparent 70%), linear-gradient(145deg, ${pal.bg} 0%, #06060b 100%)`,
        }}
      >
        {/* Subtle studio hairline pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage: `linear-gradient(to right, ${accent}18 1px, transparent 1px), linear-gradient(to bottom, ${accent}18 1px, transparent 1px)`,
            backgroundSize: '28px 28px',
            maskImage: 'radial-gradient(ellipse 75% 75% at 50% 50%, black 20%, transparent 90%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 75% 75% at 50% 50%, black 20%, transparent 90%)',
          }}
        />

        <div className="relative flex w-full min-w-0 flex-col items-center gap-1.5 px-3 text-center sm:gap-2.5 sm:px-4">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-black/35 p-1 shadow-[0_18px_42px_-12px_rgba(0,0,0,0.85)] backdrop-blur-sm sm:h-[88px] sm:w-[88px] sm:rounded-2xl sm:p-1.5"
            style={{ borderColor: `${accent}55` }}
          >
            <img
              src={coverImage}
              alt={alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full rounded-lg object-contain sm:rounded-xl"
            />
          </div>
          {brandLabel && (
            <div className="min-w-0 max-w-full space-y-0.5">
              <p className="break-words font-display text-xs leading-tight font-semibold tracking-tight text-white/95 sm:text-sm sm:leading-normal">
                {brandLabel}
              </p>
              {brandTagline && (
                <p
                  className="break-words font-mono text-[8.5px] leading-tight tracking-[0.1em] uppercase sm:text-[9.5px] sm:tracking-[0.14em]"
                  style={{ color: accent }}
                >
                  {brandTagline}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Color-coded domain-specific vector identity for ML, Data Science, Capstone & Concept items
  return (
    <div
      className={`relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-subtle)] ${className}`}
      style={{
        background: `radial-gradient(ellipse 80% 75% at 80% 18%, ${pal.glow}, transparent 68%), linear-gradient(155deg, ${pal.bg} 0%, #07070d 100%)`,
      }}
    >
      <svg
        viewBox="0 0 400 225"
        className="absolute inset-0 h-full w-full"
        fill="none"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={`vp-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={pal.a} />
            <stop offset="100%" stopColor={pal.b} />
          </linearGradient>
          <linearGradient id={`vf-${variant}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={pal.a} stopOpacity="0.34" />
            <stop offset="100%" stopColor={pal.a} stopOpacity="0" />
          </linearGradient>
          <pattern id={`vg-${variant}`} width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M30 0H0V30" stroke="rgba(255,255,255,0.05)" strokeWidth="0.7" />
          </pattern>
        </defs>

        <rect width="400" height="225" fill={`url(#vg-${variant})`} />

        {variant === 'spacex' && (
          <g>
            <ellipse cx="200" cy="236" rx="220" ry="60" stroke={pal.b} strokeOpacity="0.28" />
            <circle cx="294" cy="176" r="22" stroke={pal.a} strokeOpacity="0.45" strokeDasharray="3 4" />
            <path d="M54 176 C 110 42, 224 28, 294 176" stroke={`url(#vp-${variant})`} strokeWidth="2.6" />
            <circle cx="294" cy="176" r="5" fill={pal.a} />
          </g>
        )}

        {(variant === 'airquality' || variant === 'retail' || variant === 'finance' || variant === 'house') && (
          <g>
            <path d="M36 174 Q 112 124, 198 106 T 364 56 L364 205 L36 205 Z" fill={`url(#vf-${variant})`} />
            <path d="M36 174 Q 112 124, 198 106 T 364 56" stroke={`url(#vp-${variant})`} strokeWidth="2.6" />
            {[74, 146, 222, 296, 352].map((x, i) => (
              <circle key={x} cx={x} cy={[154, 120, 96, 78, 60][i]} r="3.6" fill={pal.a} />
            ))}
          </g>
        )}

        {(variant === 'netflix' || variant === 'student' || variant === 'abtest') && (
          <g>
            {[46, 78, 62, 108, 86, 134, 114, 156, 130, 168].map((h, i) => (
              <rect
                key={i}
                x={64 + i * 28}
                y={192 - h * 0.72}
                width="17"
                height={h * 0.72}
                rx="4"
                fill={i % 2 === 0 ? pal.a : pal.b}
                fillOpacity={0.42 + (i % 4) * 0.14}
              />
            ))}
          </g>
        )}

        {(variant === 'segmentation' || variant === 'social' || variant === 'fraud') && (
          <g>
            <circle cx="122" cy="126" r="38" fill={`${pal.a}1a`} stroke={pal.a} strokeOpacity="0.4" strokeDasharray="3 4" />
            <circle cx="222" cy="88" r="36" fill={`${pal.b}1a`} stroke={pal.b} strokeOpacity="0.4" strokeDasharray="3 4" />
            <circle cx="298" cy="146" r="30" fill={`${pal.a}1a`} stroke={pal.a} strokeOpacity="0.4" strokeDasharray="3 4" />
            <line x1="122" y1="126" x2="222" y2="88" stroke={pal.a} strokeOpacity="0.35" />
            <line x1="222" y1="88" x2="298" y2="146" stroke={pal.b} strokeOpacity="0.35" />
            <circle cx="122" cy="126" r="5" fill={pal.a} />
            <circle cx="222" cy="88" r="6" fill={pal.b} />
            <circle cx="298" cy="146" r="5" fill={pal.a} />
          </g>
        )}

        {(variant === 'attrition' || variant === 'churn' || variant === 'diabetes' || variant === 'maintenance') && (
          <g>
            <path
              d="M36 124 H112 L134 124 L152 72 L172 162 L192 54 L214 148 L234 104 L254 124 H364"
              stroke={`url(#vp-${variant})`}
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="192" cy="54" r="4.5" fill={pal.a} />
          </g>
        )}

        {(variant === 'sentiment' || variant === 'resume' || variant === 'stylelens') && (
          <g>
            <rect x="130" y="40" width="140" height="145" rx="14" fill="rgba(10,10,18,0.75)" stroke={pal.a} strokeOpacity="0.45" />
            <rect x="154" y="64" width="60" height="7" rx="3.5" fill={pal.a} />
            <rect x="154" y="84" width="90" height="5" rx="2.5" fill="rgba(255,255,255,0.28)" />
            <rect x="154" y="98" width="70" height="5" rx="2.5" fill="rgba(255,255,255,0.2)" />
            <line x1="106" y1="122" x2="294" y2="122" stroke={`url(#vp-${variant})`} strokeWidth="2.5" />
          </g>
        )}
      </svg>

      {brandLabel && (
        <div className="relative mt-auto min-w-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-3 pt-4 pb-2.5 sm:px-4 sm:pt-6 sm:pb-3">
          <p
            className="break-words font-mono text-[9px] leading-tight tracking-[0.12em] uppercase sm:text-[10px] sm:tracking-[0.14em]"
            style={{ color: accent }}
          >
            {brandTagline || 'ML / Data Science'}
          </p>
          <p className="break-words font-display text-xs leading-snug font-semibold text-white sm:truncate sm:text-sm">
            {brandLabel}
          </p>
        </div>
      )}
    </div>
  );
}
