import {useEffect, useState} from 'react';
import confetti from 'canvas-confetti';
import {motion} from 'framer-motion';
import {Check, Flame, Sparkles} from 'lucide-react';
import {playFeedbackSound} from '../utils/sounds';
import {PipMascot} from './PipMascot';

export type StreakCelebrationMode = 'restored' | 'extended';

interface StreakCelebrationProps {
  oldStreak: number;
  newStreak: number;
  mode: StreakCelebrationMode;
  weeklyActivity: {day: string; xp: number}[];
  soundEnabled: boolean;
  onContinue: () => void;
}

const WEEK_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

const EMBERS = [
  {x: -64, y: -78, delay: 0.25, size: 10, color: '#FFC800'},
  {x: 68, y: -88, delay: 0.32, size: 12, color: '#FF9600'},
  {x: -92, y: -22, delay: 0.38, size: 8, color: '#FF6B00'},
  {x: 96, y: -16, delay: 0.44, size: 9, color: '#FFE066'},
  {x: -44, y: -112, delay: 0.48, size: 7, color: '#FF9600'},
  {x: 42, y: -118, delay: 0.54, size: 8, color: '#FFC800'},
  {x: -76, y: 26, delay: 0.42, size: 7, color: '#FFE066'},
  {x: 78, y: 22, delay: 0.5, size: 8, color: '#FF6B00'},
];

export function StreakCelebration({
  oldStreak,
  newStreak,
  mode,
  weeklyActivity,
  soundEnabled,
  onContinue,
}: StreakCelebrationProps) {
  const [lit, setLit] = useState(false);
  const [displayCount, setDisplayCount] = useState(oldStreak);

  // Align today's index (Mon=0 .. Sun=6)
  const jsDay = new Date().getDay();
  const todayIdx = jsDay === 0 ? 6 : jsDay - 1;

  useEffect(() => {
    const igniteTimer = window.setTimeout(() => {
      setLit(true);
      setDisplayCount(newStreak);
      playFeedbackSound('streak', soundEnabled);
      try {
        void confetti({
          particleCount: 110,
          spread: 85,
          origin: {y: 0.45},
          colors: ['#FF9600', '#FFC800', '#FF5500', '#FFE066', '#58CC02'],
        });
        window.setTimeout(() => {
          void confetti({
            particleCount: 60,
            angle: 60,
            spread: 58,
            origin: {x: 0.08, y: 0.6},
            colors: ['#FF9600', '#FFC800', '#FF5500'],
          });
          void confetti({
            particleCount: 60,
            angle: 120,
            spread: 58,
            origin: {x: 0.92, y: 0.6},
            colors: ['#FF9600', '#FFC800', '#FF5500'],
          });
        }, 180);
      } catch {
        // Ignore if confetti unavailable
      }
    }, 360);

    return () => window.clearTimeout(igniteTimer);
  }, [newStreak, soundEnabled]);

  const title =
    mode === 'restored'
      ? newStreak <= 1
        ? 'Your flame is back!'
        : 'Streak restored!'
      : 'Streak extended!';

  const subtitle =
    mode === 'restored'
      ? 'You brought your daily streak back to life. Keep showing up one lesson a day!'
      : 'Way to stay consistent! Another glowing day locked onto your streak calendar.';

  return (
    <motion.div
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      className="fixed inset-0 z-[70] bg-gradient-to-b from-[#1F1205] via-[#1B1F24] to-[#131F24] flex flex-col items-center justify-between px-5 py-10 overflow-y-auto text-white"
    >
      {/* Top kicker */}
      <motion.div
        initial={{opacity: 0, y: -12}}
        animate={{opacity: 1, y: 0}}
        transition={{delay: 0.15}}
        className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#FFC800]"
      >
        <Sparkles className="w-4 h-4" />
        <span>{mode === 'restored' ? 'Welcome Back' : 'Daily Milestone'}</span>
      </motion.div>

      {/* Center Stage: Duolingo-style Igniting Flame */}
      <div className="w-full max-w-sm flex flex-col items-center text-center my-auto py-4">
        <div className="relative flex items-center justify-center w-52 h-52 mb-2">
          {/* Glowing radial sunburst behind flame */}
          <motion.div
            initial={{scale: 0.3, opacity: 0}}
            animate={lit ? {scale: [0.6, 1.25, 1.05], opacity: [0, 0.7, 0.45]} : {}}
            transition={{duration: 0.7, ease: 'easeOut'}}
            className="absolute inset-0 rounded-full bg-radial from-[#FF9600]/65 via-[#FFC800]/25 to-transparent blur-xl pointer-events-none"
          />

          {/* Shockwave ring on ignition */}
          {lit && (
            <motion.div
              initial={{scale: 0.4, opacity: 0.9}}
              animate={{scale: 1.9, opacity: 0}}
              transition={{duration: 0.75, ease: 'easeOut'}}
              className="absolute w-32 h-32 rounded-full border-4 border-[#FFC800] pointer-events-none"
            />
          )}

          {/* Floating spark embers */}
          {lit &&
            EMBERS.map((e, i) => (
              <motion.span
                key={i}
                initial={{x: 0, y: 0, scale: 0, opacity: 0}}
                animate={{
                  x: e.x,
                  y: [0, e.y, e.y - 18],
                  scale: [0, 1.2, 0],
                  opacity: [0, 1, 0],
                }}
                transition={{duration: 1.05, delay: e.delay * 0.5, ease: 'easeOut'}}
                style={{width: e.size, height: e.size, backgroundColor: e.color}}
                className="absolute rounded-full pointer-events-none shadow-[0_0_12px_rgba(255,200,0,0.85)]"
              />
            ))}

          {/* Giant Flame Icon: starts dimmed ash, springs into blazing orange */}
          <motion.div
            initial={{scale: 0.72, y: 18}}
            animate={
              lit
                ? {scale: [0.75, 1.28, 0.96, 1.06, 1], y: [10, -10, 2, -2, 0], rotate: [0, -8, 6, -3, 0]}
                : {scale: 0.72, y: 18}
            }
            transition={{duration: 0.72, type: 'spring', stiffness: 260, damping: 14}}
            className="relative flex items-center justify-center"
          >
            <Flame
              className={`w-36 h-36 transition-colors duration-300 ${
                lit
                  ? 'text-[#FF9600] fill-[#FF9600] drop-shadow-[0_0_28px_rgba(255,150,0,0.85)]'
                  : 'text-[#52606B] fill-[#3E4C56]'
              }`}
              strokeWidth={1.6}
            />
            {lit && (
              <motion.div
                initial={{scale: 0, opacity: 0}}
                animate={{scale: 1, opacity: 1}}
                transition={{delay: 0.25, type: 'spring', stiffness: 320, damping: 16}}
                className="absolute bottom-5 w-14 h-16 rounded-full bg-gradient-to-t from-[#FFC800] via-[#FFE566] to-white/90 blur-[1px] pointer-events-none"
                style={{borderRadius: '50% 50% 45% 45% / 65% 65% 35% 35%'}}
              />
            )}
          </motion.div>

          {/* Cheering Pip peeking from corner */}
          <motion.div
            initial={{x: 24, opacity: 0, scale: 0.7}}
            animate={lit ? {x: 0, opacity: 1, scale: 1} : {}}
            transition={{delay: 0.35, type: 'spring', stiffness: 240, damping: 18}}
            className="absolute -bottom-2 -right-3 pointer-events-none"
          >
            <PipMascot mood="cheering" size={76} />
          </motion.div>
        </div>

        {/* Big Animated Streak Counter */}
        <motion.div
          key={displayCount}
          initial={{scale: 0.55, y: 12, opacity: 0}}
          animate={{scale: 1, y: 0, opacity: 1}}
          transition={{type: 'spring', stiffness: 320, damping: 16}}
          className="font-display font-bold text-7xl text-[#FF9600] tabular-nums leading-none drop-shadow-[0_4px_0_#A35200]"
        >
          {displayCount}
        </motion.div>
        <div className="font-display font-bold text-2xl text-[#FFC800] mt-1">
          day streak
        </div>

        <motion.h2
          initial={{opacity: 0, y: 10}}
          animate={{opacity: 1, y: 0}}
          transition={{delay: 0.3}}
          className="font-display font-bold text-2xl sm:text-3xl text-white mt-4 leading-tight"
        >
          {title}
        </motion.h2>
        <motion.p
          initial={{opacity: 0, y: 8}}
          animate={{opacity: 1, y: 0}}
          transition={{delay: 0.4}}
          className="text-sm font-semibold text-slate-300 mt-1.5 leading-relaxed"
        >
          {subtitle}
        </motion.p>

        {/* 7-Day Streak Calendar Row */}
        <motion.div
          initial={{opacity: 0, y: 16}}
          animate={{opacity: 1, y: 0}}
          transition={{delay: 0.42}}
          className="w-full mt-7 p-4 rounded-3xl bg-white/8 border-2 border-white/12 backdrop-blur-xs"
        >
          <div className="grid grid-cols-7 gap-2">
            {WEEK_LABELS.map((label, idx) => {
              const isToday = idx === todayIdx;
              const isPastActive =
                idx < todayIdx && (weeklyActivity[idx]?.xp ?? 0) > 0;
              const active = isToday ? lit : isPastActive;

              return (
                <div key={idx} className="flex flex-col items-center gap-2">
                  <span
                    className={`text-[11px] font-extrabold ${
                      isToday ? 'text-[#FFC800]' : 'text-slate-400'
                    }`}
                  >
                    {label}
                  </span>
                  <motion.div
                    initial={false}
                    animate={
                      isToday && lit
                        ? {scale: [0.6, 1.32, 1], backgroundColor: '#FF9600'}
                        : undefined
                    }
                    transition={{type: 'spring', stiffness: 320, damping: 14, delay: 0.2}}
                    className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-colors ${
                      active
                        ? 'bg-[#FF9600] border-[#FFC800] text-white shadow-[0_0_12px_rgba(255,150,0,0.55)]'
                        : 'bg-white/6 border-white/15 text-slate-500'
                    }`}
                  >
                    {active ? (
                      <Check className="w-4 h-4 stroke-[3.2]" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-white/25" />
                    )}
                  </motion.div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{opacity: 0, y: 18}}
        animate={{opacity: 1, y: 0}}
        transition={{delay: 0.55}}
        className="w-full max-w-sm"
      >
        <button
          type="button"
          onClick={onContinue}
          className="btn-3d w-full h-14 rounded-2xl bg-[#FF9600] hover:bg-[#FFA726] border-2 border-[#D97706] shadow-[0_5px_0_#B45309] text-white font-display font-bold text-lg tracking-wide cursor-pointer"
        >
          Commit to Today’s Streak
        </button>
      </motion.div>
    </motion.div>
  );
}
