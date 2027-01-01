import {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'framer-motion';
import {Crown, Flame, HelpCircle, Snowflake, Sparkles} from 'lucide-react';
import {PipMood} from '../types';

interface PipMascotProps {
  mood?: PipMood;
  size?: number;
  className?: string;
  interactive?: boolean;
  onTap?: () => void;
}

type PoseKey =
  | 'idle'
  | 'wink'
  | 'cheering'
  | 'thinking'
  | 'sad'
  | 'fire'
  | 'frozen';

const POSE_SRC: Record<PoseKey, string> = {
  idle: '/mascot/nimo-idle.png',
  wink: '/mascot/nimo-wink.png',
  cheering: '/mascot/nimo-cheering.png',
  thinking: '/mascot/nimo-thinking.png',
  sad: '/mascot/nimo-sad.png',
  fire: '/mascot/nimo-fire.png',
  frozen: '/mascot/nimo-frozen.png',
};

const TAP_CYCLE: Array<{pose: PoseKey; quip: string}> = [
  {pose: 'wink', quip: 'Heya!'},
  {pose: 'cheering', quip: 'Let’s go!'},
  {pose: 'thinking', quip: 'Hmm…?'},
  {pose: 'sad', quip: 'Keep streak!'},
];

/**
 * Nimo — Expressive Duolingo-style 2D vector fox mascot with multi-pose cycling,
 * blinking/sparkle overlays, side-to-side dances, tears/aura, and tap quips.
 */
export function PipMascot({
  mood = 'idle',
  size = 120,
  className = '',
  interactive = true,
  onTap,
}: PipMascotProps) {
  const isMini = mood === 'mini';
  const prefersReducedMotion = useReducedMotion();
  const [tapBurst, setTapBurst] = useState(0);
  const [tapCycleIdx, setTapCycleIdx] = useState<number | null>(null);
  const [idleWinking, setIdleWinking] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const burstTimerRef = useRef<number | null>(null);
  const reactionTimerRef = useRef<number | null>(null);

  // Natural idle Duolingo pose alternation (idle <-> playful wink wave)
  useEffect(() => {
    if (prefersReducedMotion || (mood !== 'idle' && mood !== 'mini')) {
      setIdleWinking(false);
      return;
    }
    const interval = window.setInterval(() => {
      setIdleWinking(true);
      window.setTimeout(() => setIdleWinking(false), 1600);
    }, 5800);
    return () => window.clearInterval(interval);
  }, [mood, prefersReducedMotion]);

  // Subtle rhythmic blink shimmer when not mid-wink/tap
  useEffect(() => {
    if (prefersReducedMotion || size < 64) return;
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      window.setTimeout(() => setIsBlinking(false), 150);
    }, 4100);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion, size]);

  useEffect(() => {
    return () => {
      if (burstTimerRef.current) window.clearTimeout(burstTimerRef.current);
      if (reactionTimerRef.current) window.clearTimeout(reactionTimerRef.current);
    };
  }, []);

  const handleTap = () => {
    if (interactive) {
      setTapBurst((c) => c + 1);
      setTapCycleIdx((prev) => (prev === null ? 0 : (prev + 1) % TAP_CYCLE.length));
      if (burstTimerRef.current) window.clearTimeout(burstTimerRef.current);
      burstTimerRef.current = window.setTimeout(() => {
        setTapBurst(0);
      }, 650);
      if (reactionTimerRef.current) window.clearTimeout(reactionTimerRef.current);
      reactionTimerRef.current = window.setTimeout(() => {
        setTapCycleIdx(null);
      }, 2200);
    }
    onTap?.();
  };

  const activeReaction = tapCycleIdx !== null ? TAP_CYCLE[tapCycleIdx] : null;
  const activePose: PoseKey = (() => {
    if (activeReaction) return activeReaction.pose;
    if (mood === 'idle' || mood === 'mini') return idleWinking ? 'wink' : 'idle';
    if (mood === 'crown') return 'cheering';
    return mood;
  })();

  const src = POSE_SRC[activePose] ?? POSE_SRC.idle;

  // Duolingo-inspired asymmetric character choreography (sways, ear leans, dances, shivers — never repetitive bounce-only)
  const ambientAnimation = (() => {
    if (prefersReducedMotion) return {};
    switch (activePose) {
      case 'wink':
        return {
          rotate: [0, -6, 4.5, -2, 0],
          x: [0, -2.5, 2.5, 0, 0],
          y: [0, -3, -1, 0, 0],
          scaleX: [1, 1.03, 0.98, 1.01, 1],
          scaleY: [1, 0.97, 1.03, 0.99, 1],
        };
      case 'cheering':
        return {
          rotate: [0, -7, 7, -5, 4, 0],
          x: [0, -4, 4, -2.5, 2, 0],
          y: [0, -6, -2, -9, -1, 0],
          scaleX: [1, 0.96, 1.05, 0.95, 1.02, 1],
          scaleY: [1, 1.05, 0.95, 1.06, 0.98, 1],
        };
      case 'fire':
        return {
          rotate: [0, -4, 4, -3, 2, 0],
          x: [0, -2, 2, -1.5, 1.5, 0],
          y: [0, -5, -1, -7, 0, 0],
          scaleX: [1, 0.97, 1.04, 0.97, 1.02, 1],
          scaleY: [1, 1.05, 0.96, 1.05, 0.99, 1],
        };
      case 'thinking':
        return {
          rotate: [0, -6.5, -6.5, 2.5, -2, 0],
          x: [0, -3, -3, 2, -1, 0],
          y: [0, 0, -1.5, 1, 0, 0],
          scaleY: [1, 0.99, 1.01, 0.985, 1, 1],
        };
      case 'sad':
        return {
          rotate: [0, -3.5, 1.8, -2.8, 0.8, 0],
          y: [0, 3.5, 5, 3, 1, 0],
          scaleX: [1, 1.03, 1.04, 1.02, 1, 1],
          scaleY: [1, 0.96, 0.945, 0.97, 1, 1],
        };
      case 'frozen':
        return {
          x: [0, -2.8, 2.8, -2.2, 2.2, 0, 0, 0],
          y: [0, -1, 0, -1, 0, 0, 0, 0],
          rotate: [0, -2, 2, -1.5, 1.5, 0, 0, 0],
        };
      default:
        // Playful curious breath & head-tilt cadence (not monotonous up-down)
        return isMini
          ? {
              rotate: [0, -4, 3, 0, 0],
              y: [0, -2, 0, -1, 0],
              scaleY: [1, 1.02, 0.99, 1.01, 1],
            }
          : {
              rotate: [0, -4.5, -2, 3.5, 0, 0],
              x: [0, -2.2, 0, 2.5, 0, 0],
              y: [0, -1.5, 0.5, -2, 0, 0],
              scaleX: [1, 1.02, 0.99, 1.015, 1, 1],
              scaleY: [1, 0.98, 1.015, 0.99, 1, 1],
            };
    }
  })();

  const ambientTransition = (() => {
    if (prefersReducedMotion) return {duration: 0};
    switch (activePose) {
      case 'wink':
        return {duration: 1.5, times: [0, 0.25, 0.55, 0.8, 1], repeat: Infinity, ease: 'easeInOut' as const};
      case 'cheering':
        return {duration: 2.0, times: [0, 0.2, 0.4, 0.62, 0.82, 1], repeat: Infinity, ease: 'easeInOut' as const};
      case 'fire':
        return {duration: 1.8, times: [0, 0.22, 0.42, 0.62, 0.82, 1], repeat: Infinity, ease: 'easeInOut' as const};
      case 'frozen':
        return {duration: 3.2, times: [0, 0.08, 0.16, 0.24, 0.32, 0.4, 0.72, 1], repeat: Infinity, ease: 'easeInOut' as const};
      case 'sad':
        return {duration: 4.4, times: [0, 0.25, 0.5, 0.72, 0.88, 1], repeat: Infinity, ease: 'easeInOut' as const};
      case 'thinking':
        return {duration: 4.6, times: [0, 0.22, 0.5, 0.7, 0.85, 1], repeat: Infinity, ease: 'easeInOut' as const};
      default:
        return isMini
          ? {duration: 5.0, times: [0, 0.22, 0.44, 0.68, 1], repeat: Infinity, ease: 'easeInOut' as const}
          : {duration: 5.8, times: [0, 0.2, 0.4, 0.62, 0.82, 1], repeat: Infinity, ease: 'easeInOut' as const};
    }
  })();

  const shadowScaleAnimation = (() => {
    if (prefersReducedMotion) return {};
    switch (activePose) {
      case 'cheering':
        return {scaleX: [1, 0.8, 1.08, 0.82, 1.02, 1], opacity: [0.22, 0.13, 0.25, 0.14, 0.22, 0.22]};
      case 'fire':
        return {scaleX: [1, 0.84, 1.06, 0.86, 1, 1], opacity: [0.24, 0.14, 0.25, 0.16, 0.22, 0.24]};
      case 'sad':
        return {scaleX: [1, 1.07, 1.1, 1.04, 1, 1], opacity: [0.22, 0.28, 0.28, 0.24, 0.22, 0.22]};
      default:
        return {scaleX: [1, 0.94, 1.01, 0.95, 1, 1], opacity: [0.18, 0.15, 0.19, 0.15, 0.18, 0.18]};
    }
  })();

  const glowClass =
    activePose === 'frozen'
      ? 'drop-shadow-[0_6px_14px_rgba(28,176,246,0.45)]'
      : activePose === 'fire'
        ? 'drop-shadow-[0_6px_14px_rgba(255,150,0,0.42)]'
        : mood === 'crown'
          ? 'drop-shadow-[0_6px_14px_rgba(123,92,255,0.4)]'
          : 'drop-shadow-[0_6px_10px_rgba(15,23,42,0.14)]';

  return (
    <motion.div
      onClick={handleTap}
      className={`relative inline-flex items-center justify-center select-none ${interactive ? 'cursor-pointer' : ''} ${className}`}
      style={{width: size, height: size}}
      whileHover={interactive ? {scale: 1.07, rotate: -2} : undefined}
      whileTap={interactive ? {scale: 0.9, y: 3} : undefined}
      transition={{type: 'spring', stiffness: 420, damping: 18}}
      aria-label={`Nimo mascot (${activePose})`}
      role="img"
    >
      {/* Grounded shadow reacting to leans & dances */}
      {size >= 44 && (
        <motion.div
          className="absolute bottom-[3%] left-1/2 -translate-x-1/2 rounded-full bg-slate-900/20 dark:bg-black/45 blur-[2px] pointer-events-none"
          style={{width: size * 0.56, height: Math.max(5, size * 0.085)}}
          animate={shadowScaleAnimation}
          transition={ambientTransition}
        />
      )}

      {/* Ambient mood aura */}
      {activePose === 'fire' && !prefersReducedMotion && (
        <motion.div
          className="absolute inset-2 rounded-full bg-[#FF9600]/24 blur-md pointer-events-none"
          animate={{scale: [0.92, 1.16, 0.95], opacity: [0.45, 0.92, 0.45]}}
          transition={{duration: 1.4, repeat: Infinity, ease: 'easeInOut'}}
        />
      )}
      {activePose === 'frozen' && !prefersReducedMotion && (
        <motion.div
          className="absolute inset-2 rounded-full bg-[#1CB0F6]/25 blur-md pointer-events-none"
          animate={{scale: [0.94, 1.12, 0.94], opacity: [0.45, 0.85, 0.45]}}
          transition={{duration: 2.2, repeat: Infinity, ease: 'easeInOut'}}
        />
      )}
      {(activePose === 'cheering' || mood === 'crown') && !isMini && !prefersReducedMotion && (
        <motion.div
          className="absolute inset-3 rounded-full bg-[#58CC02]/18 blur-md pointer-events-none"
          animate={{scale: [0.9, 1.18, 0.9], opacity: [0.35, 0.85, 0.35]}}
          transition={{duration: 1.8, repeat: Infinity, ease: 'easeInOut'}}
        />
      )}

      {/* Playful tap quip bubble */}
      <AnimatePresence>
        {activeReaction && size >= 76 && (
          <motion.div
            key={`quip-${tapBurst}`}
            initial={{opacity: 0, y: 8, scale: 0.75}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: -4, scale: 0.85}}
            transition={{type: 'spring', stiffness: 420, damping: 22}}
            className="absolute -top-6 right-0 z-20 px-2.5 py-1 rounded-xl bg-white dark:bg-[#1B2B32] border-2 border-[#58CC02] text-[#2F7D00] dark:text-[#89E219] text-[11px] font-display font-bold shadow-sm whitespace-nowrap pointer-events-none"
          >
            {activeReaction.quip}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive squash & stretch spring wrapper */}
      <motion.div
        key={`${tapBurst}-${activePose}`}
        className="relative w-full h-full flex items-center justify-center pointer-events-none"
        initial={
          tapBurst > 0
            ? {scaleX: 1.14, scaleY: 0.84, rotate: -5}
            : {opacity: 0.85, scale: 0.96}
        }
        animate={
          tapBurst > 0
            ? {
                y: [0, -10, 0],
                scaleX: [1.14, 0.93, 1],
                scaleY: [0.84, 1.1, 1],
                rotate: [-5, 5, 0],
              }
            : {opacity: 1, scale: 1, y: 0, rotate: 0}
        }
        transition={{duration: tapBurst > 0 ? 0.45 : 0.22, ease: 'easeOut'}}
        style={{transformOrigin: '50% 88%'}}
      >
        <motion.img
          src={src}
          alt="Nimo"
          draggable={false}
          className={`relative w-full h-full object-contain pointer-events-none transition-[filter] duration-150 ${
            isBlinking ? 'brightness-95' : ''
          } ${glowClass}`}
          style={{transformOrigin: '50% 88%'}}
          animate={ambientAnimation}
          transition={ambientTransition}
        />
      </motion.div>

      {/* Joyful tap burst sparkles */}
      <AnimatePresence>
        {tapBurst > 0 && !prefersReducedMotion && (
          <motion.span
            key={`burst-${tapBurst}`}
            initial={{scale: 0.4, opacity: 1, y: 0}}
            animate={{scale: 1.35, opacity: 0, y: -18}}
            exit={{opacity: 0}}
            transition={{duration: 0.55, ease: 'easeOut'}}
            className="absolute -top-1 left-1 text-[#FFC800] pointer-events-none"
          >
            <Sparkles className="w-5 h-5" />
          </motion.span>
        )}
      </AnimatePresence>

      {/* Thinking floating question badge */}
      {activePose === 'thinking' && size >= 64 && !prefersReducedMotion && (
        <motion.span
          className="absolute -top-1 right-1 text-[#1CB0F6] drop-shadow-xs pointer-events-none"
          animate={{y: [0, -5, 0], rotate: [-8, 8, -8]}}
          transition={{duration: 2.2, repeat: Infinity, ease: 'easeInOut'}}
        >
          <HelpCircle
            className="fill-[#DDF4FF] dark:fill-[#132934]"
            style={{width: Math.max(16, size * 0.2), height: Math.max(16, size * 0.2)}}
          />
        </motion.span>
      )}

      {/* Dramatic Duolingo-style cartoon tear drops in sad state */}
      {activePose === 'sad' && size >= 68 && !prefersReducedMotion && (
        <>
          <motion.span
            className="absolute top-[42%] left-[24%] w-2 h-2.5 rounded-full bg-[#38BDF8] shadow-xs pointer-events-none"
            animate={{y: [0, 14], opacity: [0.95, 0], scale: [1, 0.75]}}
            transition={{duration: 1.5, repeat: Infinity, ease: 'easeIn'}}
          />
          <motion.span
            className="absolute top-[44%] right-[25%] w-2 h-2.5 rounded-full bg-[#38BDF8] shadow-xs pointer-events-none"
            animate={{y: [0, 14], opacity: [0.95, 0], scale: [1, 0.75]}}
            transition={{duration: 1.5, delay: 0.7, repeat: Infinity, ease: 'easeIn'}}
          />
        </>
      )}

      {/* Crown accent */}
      {mood === 'crown' && size >= 56 && (
        <motion.span
          className="absolute -top-1.5 left-1/2 -translate-x-1/2 text-[#FFC800] drop-shadow-sm pointer-events-none"
          animate={prefersReducedMotion ? undefined : {y: [0, -4, 0], rotate: [-6, 6, -6]}}
          transition={{duration: 2.0, repeat: Infinity, ease: 'easeInOut'}}
        >
          <Crown
            className="fill-[#FFC800]"
            style={{width: Math.max(18, size * 0.24), height: Math.max(18, size * 0.24)}}
          />
        </motion.span>
      )}

      {/* Frost crystals */}
      {activePose === 'frozen' && size >= 52 && (
        <>
          <motion.span
            className="absolute top-1 right-1 text-[#1CB0F6] pointer-events-none"
            animate={prefersReducedMotion ? undefined : {rotate: [0, 360], scale: [0.9, 1.12, 0.9]}}
            transition={{duration: 6, repeat: Infinity, ease: 'linear'}}
          >
            <Snowflake style={{width: Math.max(14, size * 0.18), height: Math.max(14, size * 0.18)}} />
          </motion.span>
          <motion.span
            className="absolute bottom-3 left-1 text-[#7DD3FC] pointer-events-none"
            animate={prefersReducedMotion ? undefined : {y: [0, -5, 0], opacity: [0.55, 1, 0.55]}}
            transition={{duration: 2.4, repeat: Infinity, ease: 'easeInOut'}}
          >
            <Snowflake style={{width: Math.max(10, size * 0.13), height: Math.max(10, size * 0.13)}} />
          </motion.span>
        </>
      )}

      {/* Streak fire embers */}
      {activePose === 'fire' && size >= 56 && (
        <>
          <motion.span
            className="absolute top-0 right-1 text-[#FF9600] pointer-events-none"
            animate={prefersReducedMotion ? undefined : {y: [0, -5, 0], scale: [1, 1.2, 1]}}
            transition={{duration: 1.2, repeat: Infinity, ease: 'easeInOut'}}
          >
            <Flame
              className="fill-[#FFC800]"
              style={{width: Math.max(16, size * 0.2), height: Math.max(16, size * 0.2)}}
            />
          </motion.span>
          <motion.span
            className="absolute bottom-4 left-2 w-2 h-2 rounded-full bg-[#FFC800] pointer-events-none"
            animate={prefersReducedMotion ? undefined : {y: [0, -14], opacity: [0.9, 0], scale: [1, 0.4]}}
            transition={{duration: 1.3, repeat: Infinity, ease: 'easeOut'}}
          />
        </>
      )}

      {/* Celebration confetti sparks */}
      {activePose === 'cheering' && size >= 76 && !prefersReducedMotion && (
        <>
          <motion.span
            className="absolute top-1 left-1 text-[#FFC800] pointer-events-none"
            animate={{scale: [0.8, 1.28, 0.8], opacity: [0.6, 1, 0.6], rotate: [0, 24, 0]}}
            transition={{duration: 1.5, repeat: Infinity, ease: 'easeInOut'}}
          >
            <Sparkles className="w-4 h-4" />
          </motion.span>
          <motion.span
            className="absolute top-2 right-1 text-[#58CC02] pointer-events-none"
            animate={{scale: [0.7, 1.2, 0.7], opacity: [0.5, 1, 0.5], y: [0, -5, 0]}}
            transition={{duration: 1.7, delay: 0.35, repeat: Infinity, ease: 'easeInOut'}}
          >
            <Sparkles className="w-3.5 h-3.5" />
          </motion.span>
        </>
      )}

      {/* Wink friendly sparkle */}
      {(activePose === 'wink' || (activePose === 'idle' && size >= 84)) && !prefersReducedMotion && (
        <motion.span
          className="absolute top-2 right-1.5 text-[#58CC02] pointer-events-none"
          animate={{scale: [0.7, 1.2, 0.7], opacity: [0.3, 0.95, 0.3]}}
          transition={{duration: 2.8, repeat: Infinity, ease: 'easeInOut'}}
        >
          <Sparkles className="w-3.5 h-3.5" />
        </motion.span>
      )}
    </motion.div>
  );
}

/** Alias with new name for clean imports across Nimo components */
export const NimoMascot = PipMascot;
