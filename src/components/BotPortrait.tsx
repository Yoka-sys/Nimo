import {useMemo} from 'react';
import {getBotPortraitSpec, hashSeed} from '../utils/botAvatars';

interface BotPortraitProps {
  seed: string;
  size: number;
}

/**
 * Crisp, offline-safe inline SVG student portrait generated deterministically
 * from a classmate ID/name. Every bot gets a unique look with zero external URLs.
 */
export function BotPortrait({seed, size}: BotPortraitProps) {
  const spec = useMemo(() => getBotPortraitSpec(seed), [seed]);
  const gradId = useMemo(() => `bp-${hashSeed(seed).toString(36)}`, [seed]);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full block"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={spec.bgFrom} />
          <stop offset="100%" stopColor={spec.bgTo} />
        </linearGradient>
      </defs>

      {/* Vibrant background + subtle geometric glow */}
      <rect width="80" height="80" fill={`url(#${gradId})`} />
      <circle cx="14" cy="18" r="14" fill={spec.bgAccent} fillOpacity="0.22" />
      <circle cx="70" cy="64" r="18" fill="#FFFFFF" fillOpacity="0.12" />

      {/* Back hair shapes */}
      {spec.hairStyle === 'afro' && (
        <circle cx="40" cy="31" r="24" fill={spec.hairColor} />
      )}
      {spec.hairStyle === 'curly' && (
        <g fill={spec.hairColor}>
          <circle cx="24" cy="24" r="9" />
          <circle cx="40" cy="18" r="11" />
          <circle cx="56" cy="24" r="9" />
          <circle cx="21" cy="34" r="8" />
          <circle cx="59" cy="34" r="8" />
        </g>
      )}
      {spec.hairStyle === 'bun' && (
        <g fill={spec.hairColor}>
          <circle cx="40" cy="14" r="10.5" />
          <rect x="21" y="20" width="38" height="26" rx="18" />
        </g>
      )}
      {spec.hairStyle === 'braids' && (
        <g fill={spec.hairColor}>
          <rect x="19" y="20" width="42" height="32" rx="19" />
          <rect x="16" y="34" width="7" height="30" rx="3.5" />
          <rect x="57" y="34" width="7" height="30" rx="3.5" />
          <circle cx="19.5" cy="61" r="2.6" fill={spec.shirtAccent} />
          <circle cx="60.5" cy="61" r="2.6" fill={spec.shirtAccent} />
        </g>
      )}
      {spec.hairStyle === 'twists' && (
        <g fill={spec.hairColor}>
          <circle cx="26" cy="17" r="7" />
          <circle cx="36" cy="14" r="7.5" />
          <circle cx="46" cy="14.5" r="7.5" />
          <circle cx="55" cy="18" r="7" />
          <circle cx="20" cy="27" r="6.5" />
          <circle cx="60" cy="27" r="6.5" />
        </g>
      )}
      {spec.hairStyle === 'headscarf' && (
        <path
          d="M15 44C15 22 25 11 40 11C55 11 65 22 65 44L68 74H12L15 44Z"
          fill={spec.shirtAccent}
        />
      )}

      {/* Shoulders & outfit */}
      <path d="M12 80C12 61 24 55 40 55C56 55 68 61 68 80H12Z" fill={spec.shirtColor} />
      {spec.shirtStyle === 'collar' && (
        <g>
          <path d="M31 55L40 65L49 55" fill="#FFFFFF" />
          <path d="M34 55L40 62L46 55" fill={spec.shirtAccent} />
        </g>
      )}
      {spec.shirtStyle === 'hoodie' && (
        <g>
          <path d="M26 57C31 64 49 64 54 57" stroke={spec.shirtAccent} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="34" y1="62" x2="34" y2="73" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <line x1="46" y1="62" x2="46" y2="73" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {spec.shirtStyle === 'stripe' && (
        <rect x="18" y="69" width="44" height="5" rx="2.5" fill={spec.shirtAccent} opacity="0.88" />
      )}

      {/* Neck */}
      <rect x="34" y="48" width="12" height="11" rx="5" fill={spec.skinShade} />

      {/* Ears + optional earrings */}
      <circle cx="22" cy="37" r="4.5" fill={spec.skinShade} />
      <circle cx="58" cy="37" r="4.5" fill={spec.skinShade} />
      {spec.earrings && (
        <g fill="#FFC800">
          <circle cx="21" cy="42.5" r="2" />
          <circle cx="59" cy="42.5" r="2" />
        </g>
      )}

      {/* Head */}
      <rect x="23" y="19" width="34" height="36" rx="17" fill={spec.skin} />

      {/* Front hairline */}
      {(spec.hairStyle === 'fade' || spec.hairStyle === 'short') && (
        <path
          d="M23 32C23 21 30 15 40 15C50 15 57 21 57 32C54 27 48 24 40 24C32 24 26 27 23 32Z"
          fill={spec.hairColor}
        />
      )}
      {(spec.hairStyle === 'afro' || spec.hairStyle === 'curly' || spec.hairStyle === 'twists') && (
        <path
          d="M24 29C28 22 52 22 56 29C52 25 28 25 24 29Z"
          fill={spec.hairColor}
        />
      )}
      {(spec.hairStyle === 'braids' || spec.hairStyle === 'bun') && (
        <path
          d="M23 30C24 20 31 16 40 16C49 16 56 20 57 30C51 24 42 23 40 26C38 23 29 24 23 30Z"
          fill={spec.hairColor}
        />
      )}
      {spec.hairStyle === 'headscarf' && (
        <path
          d="M21 31C21 20 29 14 40 14C51 14 59 20 59 31C55 24 48 22 40 22C32 22 25 24 21 31Z"
          fill={spec.shirtAccent}
        />
      )}

      {/* Subtle blush */}
      <circle cx="29.5" cy="40.5" r="2.8" fill="#F43F5E" opacity="0.2" />
      <circle cx="50.5" cy="40.5" r="2.8" fill="#F43F5E" opacity="0.2" />

      {/* Brows */}
      <path d="M29 31.5C30.8 30.2 33.4 30.2 35.2 31.4" stroke="#1F1612" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M44.8 31.4C46.6 30.2 49.2 30.2 51 31.5" stroke="#1F1612" strokeWidth="1.9" strokeLinecap="round" />

      {/* Eyes */}
      <circle cx="32.3" cy="36" r="2.3" fill="#111827" />
      <circle cx="47.7" cy="36" r="2.3" fill="#111827" />
      <circle cx="33.1" cy="35.1" r="0.8" fill="#FFFFFF" />
      <circle cx="48.5" cy="35.1" r="0.8" fill="#FFFFFF" />

      {/* Glasses */}
      {spec.glasses === 'round' && (
        <g stroke="#1E293B" strokeWidth="1.9" fill="none">
          <circle cx="32.3" cy="36" r="5.5" />
          <circle cx="47.7" cy="36" r="5.5" />
          <line x1="37.8" y1="36" x2="42.2" y2="36" />
        </g>
      )}
      {spec.glasses === 'square' && (
        <g stroke="#0F172A" strokeWidth="1.9" fill="none">
          <rect x="26.5" y="31.5" width="11.5" height="9" rx="2.5" />
          <rect x="42" y="31.5" width="11.5" height="9" rx="2.5" />
          <line x1="38" y1="35.5" x2="42" y2="35.5" />
        </g>
      )}

      {/* Nose */}
      <path d="M40 36.5C39.2 39 39.2 40.5 40.5 40.8" stroke={spec.skinShade} strokeWidth="1.8" strokeLinecap="round" />

      {/* Expression */}
      {spec.expression === 'smile' && (
        <path d="M35 45C37 47.6 43 47.6 45 45" stroke="#451A03" strokeWidth="2.1" strokeLinecap="round" />
      )}
      {spec.expression === 'grin' && (
        <g>
          <path d="M34.5 44.5C36 49 44 49 45.5 44.5H34.5Z" fill="#FFFFFF" />
          <path d="M34.5 44.5C36 49 44 49 45.5 44.5" stroke="#451A03" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      )}
      {spec.expression === 'calm' && (
        <path d="M36.5 45.5C38 46.5 42 46.5 43.5 45.5" stroke="#451A03" strokeWidth="2" strokeLinecap="round" />
      )}
    </svg>
  );
}
