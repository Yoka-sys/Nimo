import {motion, useReducedMotion} from 'framer-motion';

interface AiOrbIconProps {
  size?: number;
  thinking?: boolean;
  className?: string;
}

/**
 * Animated Nimo AI assistant emblem: floating luminous core, counter-rotating
 * orbital rings, gentle orbiting spark particles, and expressive blinking eyes.
 */
export function AiOrbIcon({size = 36, thinking = false, className = ''}: AiOrbIconProps) {
  const prefersReduced = useReducedMotion();
  const animate = !prefersReduced;
  const uid = `nimo-orb-${size}`;

  return (
    <motion.span
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={{width: size, height: size}}
      animate={
        animate
          ? thinking
            ? {scale: [1, 1.07, 1], y: [0, -1.5, 0]}
            : {y: [0, -2, 0]}
          : undefined
      }
      transition={{
        duration: thinking ? 0.9 : 3.2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
      >
        <defs>
          <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.6" />
            <stop offset="55%" stopColor="#7B5CFF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#7B5CFF" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-core`} x1="14" y1="12" x2="50" y2="52" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="52%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#9333EA" />
          </linearGradient>
          <linearGradient id={`${uid}-ring`} x1="6" y1="20" x2="58" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#C4B5FD" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id={`${uid}-ring2`} x1="12" y1="50" x2="52" y2="14" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#58CC02" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Ambient halo pulse */}
        <motion.circle
          cx="32"
          cy="32"
          r="29"
          fill={`url(#${uid}-glow)`}
          animate={
            animate
              ? {
                  scale: thinking ? [0.92, 1.16, 0.92] : [0.95, 1.08, 0.95],
                  opacity: thinking ? [0.65, 1, 0.65] : [0.55, 0.85, 0.55],
                }
              : undefined
          }
          style={{transformOrigin: '32px 32px'}}
          transition={{
            duration: thinking ? 1.05 : 2.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Back orbital ring */}
        <motion.g
          style={{transformOrigin: '32px 32px'}}
          animate={animate ? {rotate: 360} : undefined}
          transition={{
            duration: thinking ? 2.4 : 9,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <ellipse
            cx="32"
            cy="32"
            rx="26"
            ry="11"
            transform="rotate(-24 32 32)"
            stroke={`url(#${uid}-ring2)`}
            strokeWidth="2.2"
            strokeDasharray="18 12"
            strokeLinecap="round"
            opacity="0.85"
          />
        </motion.g>

        {/* Luminous floating sphere body */}
        <motion.circle
          cx="32"
          cy="32"
          r="17.5"
          fill={`url(#${uid}-core)`}
          animate={
            animate
              ? thinking
                ? {scale: [1, 1.05, 0.98, 1]}
                : {scale: [1, 1.03, 1]}
              : undefined
          }
          style={{transformOrigin: '32px 32px'}}
          transition={{
            duration: thinking ? 1.1 : 3.2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Specular highlight */}
        <ellipse
          cx="26"
          cy="22"
          rx="8"
          ry="4.2"
          transform="rotate(-22 26 22)"
          fill="#FFFFFF"
          opacity="0.34"
        />

        {/* Inner dark visor face for crisp eye readability */}
        <rect
          x="19.5"
          y="25.5"
          width="25"
          height="13.5"
          rx="6.75"
          fill="#0F172A"
          fillOpacity="0.62"
        />

        {/* Expressive eyes (blink periodically or pulse softly when thinking) */}
        <motion.g
          style={{transformOrigin: '32px 32px'}}
          animate={
            animate
              ? thinking
                ? {scaleY: [1, 0.55, 1], x: [-1.2, 1.2, -1.2]}
                : {scaleY: [1, 1, 1, 1, 1, 0.14, 1, 1]}
              : undefined
          }
          transition={{
            duration: thinking ? 1.2 : 4.6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <rect x="24.2" y="29" width="4.8" height="6.6" rx="2.4" fill="#7DD3FC" />
          <rect x="35" y="29" width="4.8" height="6.6" rx="2.4" fill="#7DD3FC" />
          <circle cx="25.7" cy="30.8" r="1.1" fill="#FFFFFF" />
          <circle cx="36.5" cy="30.8" r="1.1" fill="#FFFFFF" />
        </motion.g>

        {/* Front sweeping orbital ring + glowing spark dot */}
        <motion.g
          style={{transformOrigin: '32px 32px'}}
          animate={animate ? {rotate: -360} : undefined}
          transition={{
            duration: thinking ? 1.8 : 6.8,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <ellipse
            cx="32"
            cy="32"
            rx="24.5"
            ry="9.5"
            transform="rotate(28 32 32)"
            stroke={`url(#${uid}-ring)`}
            strokeWidth="2.4"
            strokeDasharray="24 22"
            strokeLinecap="round"
          />
          <circle cx="53.5" cy="43.5" r="3.4" fill="#FFFFFF" />
          <circle cx="53.5" cy="43.5" r="5.5" fill="#7DD3FC" opacity="0.45" />
        </motion.g>

        {/* Floating mini crown spark */}
        <motion.g
          animate={
            animate
              ? {
                  y: thinking ? [0, -3.5, 0] : [0, -2.5, 0],
                  opacity: [0.7, 1, 0.7],
                  scale: thinking ? [0.9, 1.25, 0.9] : [0.85, 1.1, 0.85],
                }
              : undefined
          }
          style={{transformOrigin: '49px 13px'}}
          transition={{
            duration: thinking ? 0.85 : 2.3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <path
            d="M49 7.5L50.4 11.6L54.5 13L50.4 14.4L49 18.5L47.6 14.4L43.5 13L47.6 11.6L49 7.5Z"
            fill="#FFC800"
          />
        </motion.g>
      </svg>
    </motion.span>
  );
}
