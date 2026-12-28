import type { ArtworkVariant } from '../data/projects';

interface ProjectArtworkProps {
  variant: ArtworkVariant;
  thumbnailImage?: string;
  alt?: string;
  className?: string;
}

/**
 * Displays a genuine project poster thumbnail when available, otherwise renders
 * crisp vector editorial artwork tailored to each project's domain.
 */
export function ProjectArtwork({
  variant,
  thumbnailImage,
  alt = '',
  className = '',
}: ProjectArtworkProps) {
  if (thumbnailImage) {
    return (
      <div
        className={`relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#08070d] ${className}`}
      >
        <img
          src={thumbnailImage}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#07080f] ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 75% 20%, rgba(139,92,246,0.2), transparent 62%), radial-gradient(ellipse 65% 65% at 15% 88%, rgba(99,102,241,0.18), transparent 65%)',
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
          <linearGradient id={`pgrad-${variant}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C4B5FD" />
            <stop offset="50%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>
          <linearGradient id={`pfill-${variant}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </linearGradient>
          <pattern id={`pgrid-${variant}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M28 0H0V28" stroke="rgba(167,139,250,0.08)" strokeWidth="0.7" />
          </pattern>
        </defs>

        <rect width="400" height="225" fill={`url(#pgrid-${variant})`} />

        {(variant === 'lms' || variant === 'clientflow' || variant === 'clientora' || variant === 'dailypro') && (
          <g>
            <rect x="46" y="34" width="308" height="158" rx="14" fill="rgba(15,17,29,0.88)" stroke="rgba(167,139,250,0.34)" />
            <rect x="46" y="34" width="68" height="158" rx="14" fill="rgba(139,92,246,0.1)" />
            <rect x="60" y="54" width="40" height="6" rx="3" fill="#A78BFA" fillOpacity="0.8" />
            <rect x="60" y="72" width="34" height="4" rx="2" fill="rgba(148,163,184,0.4)" />
            <rect x="60" y="84" width="38" height="4" rx="2" fill="rgba(148,163,184,0.3)" />
            <rect x="60" y="96" width="30" height="4" rx="2" fill="rgba(148,163,184,0.3)" />
            <rect x="132" y="54" width="62" height="36" rx="8" fill="rgba(139,92,246,0.16)" stroke="rgba(167,139,250,0.35)" />
            <rect x="204" y="54" width="62" height="36" rx="8" fill="rgba(99,102,241,0.15)" stroke="rgba(129,140,248,0.3)" />
            <rect x="276" y="54" width="60" height="36" rx="8" fill="rgba(56,189,248,0.12)" stroke="rgba(56,189,248,0.3)" />
            <path d="M132 162 Q 178 118, 224 134 T 334 102 L334 172 L132 172 Z" fill={`url(#pfill-${variant})`} />
            <path d="M132 162 Q 178 118, 224 134 T 334 102" stroke={`url(#pgrad-${variant})`} strokeWidth="2.3" />
          </g>
        )}

        {(variant === 'drive' || variant === 'strikear') && (
          <g>
            <path d="M0 198 L168 92 L232 92 L400 198" stroke="rgba(167,139,250,0.35)" strokeWidth="1.5" fill="rgba(139,92,246,0.06)" />
            <line x1="200" y1="92" x2="200" y2="210" stroke="#A78BFA" strokeWidth="2" strokeDasharray="8 8" />
            <circle cx="200" cy="72" r="28" fill="rgba(139,92,246,0.16)" stroke="#C4B5FD" strokeOpacity="0.55" />
            <path d="M40 120 Q 120 76, 200 72 T 360 120" stroke={`url(#pgrad-${variant})`} strokeWidth="2" />
            <ellipse cx="200" cy="146" rx="110" ry="18" stroke="rgba(148,163,184,0.18)" />
          </g>
        )}

        {variant === 'orbitverse' && (
          <g>
            <circle cx="200" cy="112" r="20" fill={`url(#pgrad-${variant})`} />
            <circle cx="200" cy="112" r="34" stroke="rgba(196,181,253,0.45)" strokeWidth="1.1" />
            <ellipse cx="200" cy="112" rx="92" ry="30" transform="rotate(-14 200 112)" stroke="rgba(167,139,250,0.5)" strokeWidth="1.3" />
            <ellipse cx="200" cy="112" rx="142" ry="48" transform="rotate(-14 200 112)" stroke="rgba(129,140,248,0.32)" strokeWidth="1.1" strokeDasharray="5 5" />
            <circle cx="118" cy="134" r="6" fill="#C4B5FD" />
            <circle cx="312" cy="86" r="8" fill="#818CF8" />
            <circle cx="268" cy="148" r="3.5" fill="#38BDF8" />
          </g>
        )}

        {variant === 'weather' && (
          <g>
            <circle cx="256" cy="82" r="28" fill="rgba(167,139,250,0.22)" stroke="#C4B5FD" strokeOpacity="0.6" />
            <path d="M108 134 C108 112 128 96 150 98 C160 80 186 76 204 88 C222 86 240 100 240 120 C254 122 262 134 258 146 H112 C104 146 102 138 108 134 Z" fill="rgba(139,92,246,0.18)" stroke={`url(#pgrad-${variant})`} strokeWidth="2" />
            {[128, 158, 188, 218].map((x, i) => (
              <line key={x} x1={x} y1="158" x2={x - 10} y2={176 + (i % 2) * 8} stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" />
            ))}
          </g>
        )}

        {variant === 'snapqr' && (
          <g transform="translate(136 48)">
            <rect width="128" height="128" rx="14" fill="rgba(15,17,29,0.9)" stroke="#A78BFA" strokeOpacity="0.55" strokeWidth="1.5" />
            <rect x="18" y="18" width="32" height="32" rx="4" stroke="#C4B5FD" strokeWidth="4" />
            <rect x="28" y="28" width="12" height="12" rx="2" fill="#8B5CF6" />
            <rect x="78" y="18" width="32" height="32" rx="4" stroke="#C4B5FD" strokeWidth="4" />
            <rect x="88" y="28" width="12" height="12" rx="2" fill="#6366F1" />
            <rect x="18" y="78" width="32" height="32" rx="4" stroke="#C4B5FD" strokeWidth="4" />
            <rect x="28" y="88" width="12" height="12" rx="2" fill="#A78BFA" />
            <rect x="62" y="62" width="12" height="12" rx="2" fill="#8B5CF6" />
            <rect x="82" y="62" width="12" height="12" rx="2" fill="#C4B5FD" />
            <rect x="98" y="82" width="12" height="28" rx="2" fill="#6366F1" />
            <rect x="62" y="92" width="26" height="12" rx="2" fill="#A78BFA" />
          </g>
        )}

        {(variant === 'arcade' || variant === 'mobeenverse' || variant === 'launchpad') && (
          <g>
            <rect x="72" y="42" width="114" height="140" rx="18" fill="rgba(139,92,246,0.12)" stroke="rgba(167,139,250,0.45)" />
            <rect x="208" y="42" width="120" height="64" rx="14" fill="rgba(99,102,241,0.14)" stroke="rgba(129,140,248,0.4)" />
            <rect x="208" y="118" width="120" height="64" rx="14" fill="rgba(56,189,248,0.12)" stroke="rgba(56,189,248,0.35)" />
            <path d="M108 112 H150 M129 91 V133" stroke="#C4B5FD" strokeWidth="4" strokeLinecap="round" />
            <circle cx="250" cy="74" r="9" fill="#8B5CF6" />
            <circle cx="282" cy="74" r="9" fill="#C4B5FD" />
            <path d="M228 158 L254 140 L278 152 L308 134" stroke="#A78BFA" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        )}

        {variant === 'spacex' && (
          <g>
            <ellipse cx="200" cy="235" rx="220" ry="62" stroke="rgba(167,139,250,0.28)" strokeWidth="1" />
            <circle cx="290" cy="176" r="24" stroke="#A78BFA" strokeOpacity="0.4" strokeDasharray="3 4" />
            <circle cx="290" cy="176" r="8" stroke="#C4B5FD" strokeWidth="1.4" />
            <path d="M52 170 C 102 42, 224 30, 290 176" stroke={`url(#pgrad-${variant})`} strokeWidth="2.4" />
            <g transform="translate(274 114) rotate(16)">
              <rect x="-3" y="0" width="6" height="22" rx="2.5" fill="#EDE9FE" />
            </g>
          </g>
        )}

        {(variant === 'airquality' || variant === 'attrition' || variant === 'student' || variant === 'house' || variant === 'churn' || variant === 'diabetes' || variant === 'retail') && (
          <g>
            <path d="M40 172 Q 120 132, 200 104 T 360 54 L360 190 L40 190 Z" fill={`url(#pfill-${variant})`} />
            <path d="M40 172 Q 120 132, 200 104 T 360 54" stroke={`url(#pgrad-${variant})`} strokeWidth="2.4" />
            <path d="M40 182 Q 140 156, 230 128 T 360 96" stroke="#818CF8" strokeOpacity="0.55" strokeDasharray="5 4" strokeWidth="1.7" />
            {[74, 134, 198, 266, 326].map((x, i) => (
              <circle key={x} cx={x} cy={[156, 128, 104, 84, 62][i]} r="3.8" fill="#C4B5FD" />
            ))}
          </g>
        )}

        {(variant === 'netflix' || variant === 'finance' || variant === 'abtest' || variant === 'social') && (
          <g>
            {[42, 74, 58, 96, 84, 128, 102, 146, 118, 162, 124, 92].map((h, i) => (
              <rect
                key={i}
                x={52 + i * 25}
                y={192 - h * 0.78}
                width="14"
                height={h * 0.78}
                rx="4"
                fill={i === 9 ? '#C4B5FD' : i % 2 === 0 ? '#8B5CF6' : '#6366F1'}
                fillOpacity={i === 9 ? 0.92 : 0.48 + (i % 3) * 0.14}
              />
            ))}
          </g>
        )}

        {(variant === 'fraud' || variant === 'maintenance' || variant === 'segmentation' || variant === 'sentiment') && (
          <g>
            <circle cx="122" cy="126" r="40" fill="rgba(139,92,246,0.12)" stroke="rgba(167,139,250,0.4)" strokeDasharray="3 4" />
            <circle cx="222" cy="84" r="38" fill="rgba(99,102,241,0.12)" stroke="rgba(129,140,248,0.4)" strokeDasharray="3 4" />
            <circle cx="294" cy="142" r="34" fill="rgba(196,181,253,0.1)" stroke="rgba(196,181,253,0.4)" strokeDasharray="3 4" />
            <line x1="122" y1="126" x2="222" y2="84" stroke="rgba(167,139,250,0.35)" />
            <line x1="222" y1="84" x2="294" y2="142" stroke="rgba(167,139,250,0.35)" />
            <circle cx="122" cy="126" r="5" fill="#A78BFA" />
            <circle cx="222" cy="84" r="6" fill="#C4B5FD" />
            <circle cx="294" cy="142" r="5" fill="#818CF8" />
          </g>
        )}

        {(variant === 'resume' || variant === 'stylelens') && (
          <g>
            <rect x="132" y="38" width="136" height="150" rx="14" fill="rgba(15,17,29,0.88)" stroke="#A78BFA" strokeOpacity="0.5" />
            <rect x="156" y="64" width="58" height="8" rx="4" fill="#C4B5FD" />
            <rect x="156" y="84" width="88" height="5" rx="2.5" fill="rgba(148,163,184,0.4)" />
            <rect x="156" y="98" width="72" height="5" rx="2.5" fill="rgba(148,163,184,0.3)" />
            <line x1="108" y1="120" x2="292" y2="120" stroke={`url(#pgrad-${variant})`} strokeWidth="2.4" />
          </g>
        )}
      </svg>
    </div>
  );
}
