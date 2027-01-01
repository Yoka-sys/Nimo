import {useState} from 'react';
import confetti from 'canvas-confetti';
import {motion} from 'framer-motion';
import {CheckCircle2, Crown, Eye, RotateCcw, Sparkles, X} from 'lucide-react';
import {AppState} from '../types';
import {PipMascot} from './PipMascot';

interface MistakeReviewModalProps {
  mistakes: AppState['mistakeLog'];
  isPlus: boolean;
  onMasterMistake: (prompt: string) => void;
  onEarnXp: (xp: number) => void;
  onGoPlus: () => void;
  onClose: () => void;
}

export function MistakeReviewModal({
  mistakes,
  isPlus,
  onMasterMistake,
  onEarnXp,
  onGoPlus,
  onClose,
}: MistakeReviewModalProps) {
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [masteredCount, setMasteredCount] = useState(0);

  const safeIdx = mistakes.length > 0 ? idx % mistakes.length : 0;
  const current = mistakes[safeIdx];

  const handleMarkMastered = () => {
    if (!current) return;
    onMasterMistake(current.prompt);
    onEarnXp(10);
    const nextCount = masteredCount + 1;
    setMasteredCount(nextCount);
    setRevealed(false);
    if (mistakes.length <= 1) {
      try {
        void confetti({
          particleCount: 80,
          spread: 70,
          origin: {y: 0.6},
          colors: ['#58CC02', '#FFC800', '#1CB0F6'],
        });
      } catch {
        // Ignore if canvas unavailable
      }
    }
  };

  const handleReviewLater = () => {
    setRevealed(false);
    if (mistakes.length > 1) {
      setIdx((i) => (i + 1) % mistakes.length);
    }
  };

  return (
    <motion.div
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <motion.div
        initial={{scale: 0.92, y: 20, opacity: 0}}
        animate={{scale: 1, y: 0, opacity: 1}}
        exit={{scale: 0.92, y: 20, opacity: 0}}
        transition={{type: 'spring', stiffness: 320, damping: 26}}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white dark:bg-[#1B2B32] rounded-3xl p-5 sm:p-6 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-xs font-extrabold text-[#7B5CFF] dark:text-[#C5B7FF]">
              Nimo Plus Feature
            </div>
            <h2 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white">
              Mistake Review Lab
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl hover:bg-[#F7F7F7] dark:hover:bg-[#24363F] flex items-center justify-center text-[#777777] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!isPlus ? (
          <div className="text-center py-4">
            <PipMascot mood="thinking" size={104} />
            <h3 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white mt-3">
              Turn mistakes into mastery
            </h3>
            <p className="text-sm font-semibold text-[#777777] dark:text-slate-400 mt-1.5 mb-5">
              Upgrade to Nimo Plus to unlock unlimited interactive drills over every question you missed.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onGoPlus();
              }}
              className="btn-3d btn-3d-purple w-full h-12 rounded-2xl font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Crown className="w-4 h-4" />
              <span>Unlock Nimo Plus</span>
            </button>
          </div>
        ) : mistakes.length === 0 ? (
          <div className="text-center py-5">
            <PipMascot mood="cheering" size={110} />
            <h3 className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white mt-2">
              All Clear!
            </h3>
            <p className="text-sm font-semibold text-[#777777] dark:text-slate-400 mt-1">
              {masteredCount > 0
                ? `You just mastered ${masteredCount} tough ${
                    masteredCount === 1 ? 'question' : 'questions'
                  } (+${masteredCount * 10} XP)!`
                : 'You have zero logged mistakes right now. Every wrong answer in lessons lands here automatically.'}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="btn-3d btn-3d-green w-full h-12 rounded-2xl font-display font-bold text-sm mt-5 cursor-pointer"
            >
              Back to Studying
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-xs font-extrabold text-[#777777] dark:text-slate-400">
              <span>
                {current.courseTitle} · {current.lessonTitle}
              </span>
              <span className="text-[#7B5CFF] dark:text-[#C5B7FF] tabular-nums">
                {mistakes.length} left
              </span>
            </div>

            <div className="rounded-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#F7F7F7] dark:bg-[#131F24] p-4 space-y-3">
              <div className="font-display font-bold text-base sm:text-lg text-[#3C3C3C] dark:text-white leading-snug">
                {current.prompt}
              </div>

              {revealed ? (
                <div className="rounded-xl bg-[#D7FFB8]/60 dark:bg-[#58CC02]/15 border border-[#58CC02]/50 p-3">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#3D9C00] dark:text-[#89E219] mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Nimo’s Explanation</span>
                  </div>
                  <p className="text-sm font-semibold text-[#2E5B12] dark:text-slate-100 leading-relaxed">
                    {current.explanation}
                  </p>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setRevealed(true)}
                  className="btn-3d btn-3d-blue w-full h-11 rounded-xl font-display font-bold text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>Reveal Answer & Explanation</span>
                </button>
              )}
            </div>

            {revealed && (
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={handleReviewLater}
                  className="btn-3d btn-3d-white flex-1 h-12 rounded-2xl font-display font-bold text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Practice Again</span>
                </button>
                <button
                  type="button"
                  onClick={handleMarkMastered}
                  className="btn-3d btn-3d-green flex-1 h-12 rounded-2xl font-display font-bold text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Got It! (+10 XP)</span>
                </button>
              </div>
            )}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
