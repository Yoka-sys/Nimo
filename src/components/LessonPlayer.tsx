import {useEffect, useMemo, useState} from 'react';
import confetti from 'canvas-confetti';
import {AnimatePresence, motion} from 'framer-motion';
import {
  CheckCircle2,
  ChevronDown,
  Flame,
  Heart,
  Infinity as InfinityIcon,
  Languages,
  ListChecks,
  MessageCircle,
  Sparkles,
  Volume2,
  VolumeX,
  X,
  XCircle,
} from 'lucide-react';
import {getBilingualHintsForText} from '../data/bilingualHints';
import {CurriculumUnit, Lesson, LessonStep, MatchPairsStep} from '../types';
import {fireStreakConfettiExplosion, playFeedbackSound} from '../utils/sounds';
import {AiOrbIcon} from './AiOrbIcon';
import {LessonAiDrawer} from './LessonAiDrawer';
import {PipMascot} from './PipMascot';
import {matchAnimationForStep, TopicAnimationCard} from './TopicAnimationCard';

interface LessonPlayerProps {
  uid?: string | null;
  lesson: Lesson;
  unit: CurriculumUnit;
  courseTitle: string;
  courseSubject?: string;
  hearts: number;
  maxHearts: number;
  isPlus: boolean;
  gems: number;
  currentStreak: number;
  willExtendStreak?: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onLoseHeart: () => void;
  onRefillHearts: () => void;
  onRecordMistake: (prompt: string, explanation: string) => void;
  onGoPlus: () => void;
  onFinishLesson: (result: {
    xpEarned: number;
    accuracy: number;
    perfect: boolean;
  }) => void;
  onClose: () => void;
}

type FeedbackState = {
  correct: boolean;
  headline: string;
  explanation: string;
} | null;

const PRAISE_LINES = [
  'Nailed it!',
  'Brilliant work!',
  'Nimo is impressed!',
  'Spot on!',
  'Unstoppable!',
];

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function LessonPlayer({
  uid = null,
  lesson,
  unit,
  courseTitle,
  courseSubject = '',
  hearts,
  isPlus,
  gems,
  currentStreak,
  willExtendStreak = true,
  soundEnabled,
  onToggleSound,
  onLoseHeart,
  onRefillHearts,
  onRecordMistake,
  onGoPlus,
  onFinishLesson,
  onClose,
}: LessonPlayerProps) {
  const [queue, setQueue] = useState<LessonStep[]>(() => lesson.steps);
  const [stepIndex, setStepIndex] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [correctAnswered, setCorrectAnswered] = useState(0);
  const [mistakesMade, setMistakesMade] = useState(0);

  // Per-step interactive selections
  const [selectedMcq, setSelectedMcq] = useState<number | null>(null);
  const [selectedBlank, setSelectedBlank] = useState<string | null>(null);
  const [selectedTf, setSelectedTf] = useState<boolean | null>(null);

  // Match pairs state
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [mismatchFlash, setMismatchFlash] = useState(false);

  const [feedback, setFeedback] = useState<FeedbackState>(null);
  const [heartShake, setHeartShake] = useState(false);
  const [exitConfirm, setExitConfirm] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [displayStreak, setDisplayStreak] = useState(currentStreak);
  const [showAmharicHints, setShowAmharicHints] = useState(false);
  const [showSteps, setShowSteps] = useState(false);
  const [showTip, setShowTip] = useState(false);
  const [aiDrawerOpen, setAiDrawerOpen] = useState(false);

  const currentStep = queue[stepIndex];

  const bilingualHints = useMemo(() => {
    if (!currentStep) return [];
    const text =
      currentStep.type === 'concept'
        ? `${currentStep.title} ${currentStep.body} ${currentStep.callout ?? ''} ${currentStep.formulaLabel ?? ''}`
        : currentStep.type === 'mcq'
          ? `${currentStep.prompt} ${currentStep.options.join(' ')}`
          : currentStep.type === 'fill-blank'
            ? `${currentStep.promptBefore} ${currentStep.promptAfter} ${currentStep.wordBank.join(' ')}`
            : currentStep.type === 'true-false'
              ? currentStep.statement
              : `${currentStep.prompt} ${currentStep.pairs.map((p) => `${p.left} ${p.right}`).join(' ')}`;
    return getBilingualHintsForText(text);
  }, [currentStep]);

  const shuffledRightPairs = useMemo(() => {
    if (!currentStep || currentStep.type !== 'match-pairs') return [];
    return shuffleArray(currentStep.pairs);
  }, [currentStep]);

  const matchedAnimation = useMemo(() => {
    if (!currentStep || currentStep.type !== 'concept') return null;
    return matchAnimationForStep({
      step: currentStep,
      lessonTitle: lesson.title,
      subject: courseSubject || courseTitle,
    });
  }, [courseSubject, courseTitle, currentStep, lesson.title]);

  const progressPct = isComplete
    ? 100
    : Math.min(96, Math.round((stepIndex / Math.max(1, queue.length)) * 100));

  // Trigger confetti explosion & satisfying mascot streak fanfare when daily streak extends
  useEffect(() => {
    if (!isComplete) return;
    playFeedbackSound('complete', soundEnabled);
    try {
      void confetti({
        particleCount: 60,
        spread: 68,
        origin: {y: 0.62},
        colors: ['#58CC02', '#1CB0F6', '#FFC800', '#FF9600'],
      });
    } catch {
      // Safe no-op if canvas unavailable
    }
    const timer = window.setTimeout(() => {
      if (willExtendStreak) {
        setDisplayStreak(currentStreak + 1);
      }
      playFeedbackSound('streak', soundEnabled);
      fireStreakConfettiExplosion();
    }, 520);
    return () => window.clearTimeout(timer);
  }, [isComplete, soundEnabled, currentStreak, willExtendStreak]);

  const resetInputs = () => {
    setSelectedMcq(null);
    setSelectedBlank(null);
    setSelectedTf(null);
    setSelectedLeft(null);
    setSelectedRight(null);
    setMatchedIds([]);
    setMismatchFlash(false);
    setFeedback(null);
    setShowSteps(false);
    setShowTip(false);
  };

  const evaluateAnswer = (isCorrect: boolean, explanation: string, promptLabel: string) => {
    setTotalAnswered((n) => n + 1);
    if (isCorrect) {
      setCorrectAnswered((n) => n + 1);
      playFeedbackSound('correct', soundEnabled);
      setFeedback({
        correct: true,
        headline: PRAISE_LINES[stepIndex % PRAISE_LINES.length],
        explanation,
      });
    } else {
      setMistakesMade((n) => n + 1);
      playFeedbackSound('wrong', soundEnabled);
      if (!isPlus) {
        onLoseHeart();
        setHeartShake(true);
        window.setTimeout(() => setHeartShake(false), 450);
      }
      onRecordMistake(promptLabel, explanation);
      // Queue step again for mastery review
      setQueue((prev) => [...prev, currentStep]);
      setFeedback({
        correct: false,
        headline: 'Good try — let’s lock this in!',
        explanation,
      });
    }
  };

  const handleCheck = () => {
    if (!currentStep) return;
    if (currentStep.type === 'concept') {
      advanceNext();
      return;
    }
    if (currentStep.type === 'mcq' && selectedMcq !== null) {
      evaluateAnswer(
        selectedMcq === currentStep.correctIndex,
        currentStep.explanation,
        currentStep.prompt,
      );
    } else if (currentStep.type === 'fill-blank' && selectedBlank !== null) {
      evaluateAnswer(
        selectedBlank === currentStep.correctAnswer,
        currentStep.explanation,
        `${currentStep.promptBefore}____${currentStep.promptAfter}`,
      );
    } else if (currentStep.type === 'true-false' && selectedTf !== null) {
      evaluateAnswer(
        selectedTf === currentStep.correctAnswer,
        currentStep.explanation,
        currentStep.statement,
      );
    }
  };

  const handlePairSelect = (side: 'left' | 'right', id: string, step: MatchPairsStep) => {
    if (matchedIds.includes(id) || feedback) return;
    playFeedbackSound('tap', soundEnabled);

    const nextLeft = side === 'left' ? id : selectedLeft;
    const nextRight = side === 'right' ? id : selectedRight;

    setSelectedLeft(nextLeft);
    setSelectedRight(nextRight);

    if (nextLeft && nextRight) {
      if (nextLeft === nextRight) {
        const updated = [...matchedIds, nextLeft];
        setMatchedIds(updated);
        setSelectedLeft(null);
        setSelectedRight(null);
        playFeedbackSound('correct', soundEnabled);
        if (updated.length === step.pairs.length) {
          setTotalAnswered((n) => n + 1);
          setCorrectAnswered((n) => n + 1);
          setFeedback({
            correct: true,
            headline: 'Every pair matched!',
            explanation: step.explanation,
          });
        }
      } else {
        setMismatchFlash(true);
        playFeedbackSound('wrong', soundEnabled);
        window.setTimeout(() => {
          setSelectedLeft(null);
          setSelectedRight(null);
          setMismatchFlash(false);
        }, 420);
      }
    }
  };

  const advanceNext = () => {
    if (stepIndex + 1 >= queue.length) {
      setIsComplete(true);
    } else {
      resetInputs();
      setStepIndex((i) => i + 1);
    }
  };

  const accuracy =
    totalAnswered === 0 ? 100 : Math.round((correctAnswered / totalAnswered) * 100);
  const xpEarned = lesson.xp + (mistakesMade === 0 ? 5 : 0);

  const canCheck =
    !currentStep
      ? false
      : currentStep.type === 'concept'
        ? true
        : currentStep.type === 'mcq'
          ? selectedMcq !== null
          : currentStep.type === 'fill-blank'
            ? selectedBlank !== null
            : currentStep.type === 'true-false'
              ? selectedTf !== null
              : false;

  const isOutOfHearts = !isPlus && hearts <= 0 && !isComplete && !feedback;

  // Lesson Complete Celebration Screen
  if (isComplete) {
    return (
      <div className="fixed inset-0 z-50 bg-white dark:bg-[#131F24] flex flex-col items-center justify-center px-5 py-8 overflow-y-auto">
        <motion.div
          initial={{scale: 0.88, opacity: 0}}
          animate={{scale: 1, opacity: 1}}
          transition={{type: 'spring', stiffness: 240, damping: 20}}
          className="w-full max-w-md flex flex-col items-center text-center"
        >
          <button
            type="button"
            onClick={() => {
              playFeedbackSound('streak', soundEnabled);
              fireStreakConfettiExplosion();
            }}
            className="cursor-pointer focus:outline-none"
            title="Tap Nimo for more confetti!"
          >
            <PipMascot mood="cheering" size={170} interactive />
          </button>

          <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#FFC800] mt-2">
            Lesson Complete!
          </h1>
          <motion.div
            initial={{scale: 0.7, opacity: 0, y: 6}}
            animate={{scale: 1, opacity: 1, y: 0}}
            transition={{delay: 0.5, type: 'spring', stiffness: 320, damping: 18}}
            className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFF0E5] dark:bg-[#3B260B] border-2 border-[#FF9600] text-xs font-extrabold text-[#D97706] dark:text-[#FFC800]"
          >
            <Flame className="w-3.5 h-3.5 fill-[#FF9600] text-[#FF9600] animate-flame" />
            <span>
              {willExtendStreak
                ? 'Streak Extended! Tap Nimo to celebrate'
                : 'Daily XP Boosted! Tap Nimo to celebrate'}
            </span>
          </motion.div>
          <p className="text-sm font-bold text-[#777777] dark:text-slate-400 mt-1.5">
            {lesson.title} · Unit {unit.unitNumber}
          </p>

          {/* Animated Stat Tiles */}
          <div className="grid grid-cols-3 gap-3 w-full mt-7">
            <motion.div
              initial={{y: 20, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              transition={{delay: 0.12}}
              className="rounded-2xl border-2 border-[#FFC800] bg-[#FFFBEB] dark:bg-[#3A2E10] p-3"
            >
              <div className="text-[11px] font-extrabold text-[#D97706] dark:text-[#FFC800]">TOTAL XP</div>
              <div className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white tabular-nums mt-1">
                +{xpEarned}
              </div>
            </motion.div>

            <motion.div
              initial={{y: 20, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              transition={{delay: 0.22}}
              className="rounded-2xl border-2 border-[#58CC02] bg-[#F2FFE5] dark:bg-[#1E3512] p-3"
            >
              <div className="text-[11px] font-extrabold text-[#46A302] dark:text-[#89E219]">ACCURACY</div>
              <div className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white tabular-nums mt-1">
                {accuracy}%
              </div>
            </motion.div>

            <motion.div
              initial={{y: 20, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              transition={{delay: 0.32}}
              className="rounded-2xl border-2 border-[#FF9600] bg-[#FFF4E5] dark:bg-[#3B260B] p-3"
            >
              <div className="text-[11px] font-extrabold text-[#D97706] dark:text-[#FFC800]">STREAK</div>
              <motion.div
                key={displayStreak}
                initial={{scale: 1.4}}
                animate={{scale: 1}}
                className="font-display font-bold text-2xl text-[#FF9600] tabular-nums mt-1 flex items-center justify-center gap-1"
              >
                <Flame className="w-5 h-5 fill-[#FF9600] animate-flame" />
                {displayStreak}
              </motion.div>
            </motion.div>
          </div>

          {mistakesMade === 0 && (
            <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#58CC02]">
              <Sparkles className="w-4 h-4" />
              <span>Perfect score bonus: +5 XP</span>
            </div>
          )}

          <button
            type="button"
            onClick={() =>
              onFinishLesson({
                xpEarned,
                accuracy,
                perfect: mistakesMade === 0,
              })
            }
            className="btn-3d btn-3d-green w-full h-14 rounded-2xl font-display font-bold text-lg mt-8 cursor-pointer"
          >
            Continue to Roadmap
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-white dark:bg-[#131F24] flex flex-col">
      {/* Top Progress Bar */}
      <header className="w-full max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center gap-3 sm:gap-5 shrink-0">
        <button
          type="button"
          onClick={() => setExitConfirm(true)}
          className="w-10 h-10 rounded-xl hover:bg-[#F7F7F7] dark:hover:bg-[#1B2B32] flex items-center justify-center text-[#777777] dark:text-slate-300 cursor-pointer shrink-0"
          aria-label="Exit lesson"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="flex-1 h-3.5 bg-[#E5E5E5] dark:bg-[#24363F] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[#58CC02] rounded-full relative"
            initial={false}
            animate={{width: `${Math.max(6, progressPct)}%`}}
            transition={{type: 'spring', stiffness: 210, damping: 19}}
          >
            <span className="absolute top-1 left-2 right-2 h-1 bg-white/35 rounded-full" />
          </motion.div>
        </div>

        <span className="hidden sm:inline text-xs font-extrabold text-[#9CA3AF] dark:text-slate-400 tabular-nums shrink-0">
          {Math.min(stepIndex + 1, queue.length)}/{queue.length}
        </span>

        <button
          type="button"
          onClick={() => setAiDrawerOpen(true)}
          className="h-9 pl-1.5 pr-2.5 rounded-full bg-gradient-to-r from-[#EEF9FF] to-[#F5F3FF] dark:from-[#152E3A] dark:to-[#241E3E] border border-[#BAE6FD] dark:border-[#6366F1]/50 text-xs font-extrabold text-[#1899D6] dark:text-[#7DD3FC] inline-flex items-center gap-1 cursor-pointer shrink-0 hover:brightness-95 transition"
          title="Ask Nimo AI to explain this card"
          aria-label="Ask AI to explain this card"
        >
          <AiOrbIcon size={24} />
          <span className="hidden xs:inline">Ask AI</span>
        </button>

        <button
          type="button"
          onClick={() => setShowAmharicHints((v) => !v)}
          className={`h-9 px-2.5 rounded-xl border-2 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer shrink-0 transition-colors ${
            showAmharicHints
              ? 'bg-[#DDF4FF] dark:bg-[#1CB0F6]/25 border-[#1CB0F6] text-[#1899D6] dark:text-[#5FD0FF]'
              : 'bg-transparent border-[#E5E5E5] dark:border-[#2F4651] text-[#777777] dark:text-slate-300 hover:bg-[#F7F7F7] dark:hover:bg-[#1B2B32]'
          }`}
          title="Toggle Amharic exam-style hints"
          aria-label="Toggle Amharic hints"
        >
          <Languages className="w-3.5 h-3.5" />
          <span>አማ</span>
        </button>

        <button
          type="button"
          onClick={onToggleSound}
          className="w-9 h-9 rounded-xl hover:bg-[#F7F7F7] dark:hover:bg-[#1B2B32] flex items-center justify-center text-[#777777] dark:text-slate-300 cursor-pointer shrink-0"
          aria-label={soundEnabled ? 'Mute sounds' : 'Unmute sounds'}
        >
          {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
        </button>

        <div
          className={`flex items-center gap-1 shrink-0 ${heartShake ? 'animate-shake' : ''}`}
        >
          <Heart className="w-6 h-6 text-[#FF4B4B] fill-[#FF4B4B]" />
          <span className="font-display font-bold text-base text-[#FF4B4B] tabular-nums">
            {isPlus ? <InfinityIcon className="w-5 h-5" /> : hearts}
          </span>
        </div>
      </header>

      {/* Main Step Area */}
      <main className="flex-1 overflow-y-auto px-4 sm:px-6 pb-36 pt-2 flex flex-col items-center justify-start sm:justify-center">
        <div className="w-full max-w-xl">
          <AnimatePresence mode="wait">
            {currentStep && (
              <motion.div
                key={`${currentStep.id}-${stepIndex}`}
                initial={{opacity: 0, x: 26}}
                animate={{opacity: 1, x: 0}}
                exit={{opacity: 0, x: -26}}
                transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
              >
                {/* CONCEPT CARD — Clean, simple, uncrowded for all grades & subjects */}
                {currentStep.type === 'concept' && (() => {
                  const variant = currentStep.variant;
                  const meta =
                    variant === 'definition'
                      ? {label: 'Definition', dot: 'bg-[#1CB0F6]', text: 'text-[#0B77AD] dark:text-[#5FD0FF]'}
                      : variant === 'formula'
                        ? {label: 'Key Formula', dot: 'bg-[#7B5CFF]', text: 'text-[#5A39D8] dark:text-[#C4B5FD]'}
                        : variant === 'trick'
                          ? {label: 'Exam Trick', dot: 'bg-[#FF9600]', text: 'text-[#B45309] dark:text-[#FCD34D]'}
                          : variant === 'example'
                            ? {label: 'Example', dot: 'bg-[#00B8A9]', text: 'text-[#0F766E] dark:text-[#5EEAD4]'}
                            : null;
                  const hasWorkedSteps = Boolean(currentStep.workedSteps && currentStep.workedSteps.length > 0);
                  const hasTip = Boolean(currentStep.tipFromPip && currentStep.tipFromPip.trim().length > 0);
                  const showCalloutInline = Boolean(
                    currentStep.callout && !currentStep.formula && !matchedAnimation,
                  );

                  return (
                    <div className="rounded-3xl border border-[#E5E7EB] dark:border-[#2B4049] bg-white dark:bg-[#1B2B32] p-6 sm:p-8 shadow-sm">
                      {/* Single calm top meta line */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 ${meta ? meta.dot : 'bg-[#1CB0F6]'}`}
                          />
                          <span
                            className={`text-xs font-bold tracking-wide truncate ${
                              meta ? meta.text : 'text-[#0B77AD] dark:text-[#5FD0FF]'
                            }`}
                          >
                            {meta ? meta.label : currentStep.kicker}
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5 shrink-0">
                          {currentStep.textbookPage && (
                            <span className="text-[11px] font-semibold text-[#9CA3AF] dark:text-slate-400 tabular-nums">
                              {currentStep.textbookPage}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => setAiDrawerOpen(true)}
                            className="inline-flex items-center gap-1.5 pl-1 pr-2.5 h-7 rounded-full bg-[#F5F3FF] dark:bg-[#241E3E] hover:bg-[#EDE9FE] dark:hover:bg-[#2E2650] text-[11px] font-bold text-[#5E3FE0] dark:text-[#C4B5FD] cursor-pointer transition-colors"
                          >
                            <AiOrbIcon size={20} />
                            <span>Explain</span>
                          </button>
                        </div>
                      </div>

                      {/* Focused title + clear explanation */}
                      <h2 className="font-display font-bold text-2xl sm:text-[26px] text-[#1F2937] dark:text-white leading-snug mt-3">
                        {currentStep.title}
                      </h2>
                      <p className="text-[15px] sm:text-base font-medium text-[#4B5563] dark:text-slate-300 leading-relaxed mt-2.5">
                        {currentStep.body}
                      </p>

                      {/* Primary formula focus (clean tinted strip) */}
                      {currentStep.formula && (
                        <div
                          className={`mt-5 px-4 py-3.5 rounded-2xl text-center ${
                            variant === 'formula'
                              ? 'bg-[#F5F3FF] dark:bg-[#7B5CFF]/15'
                              : 'bg-[#F0F9FF] dark:bg-[#1CB0F6]/12'
                          }`}
                        >
                          {currentStep.formulaLabel && (
                            <div
                              className={`text-[11px] font-bold uppercase tracking-wider mb-1 ${
                                variant === 'formula'
                                  ? 'text-[#6D28D9] dark:text-[#C4B5FD]'
                                  : 'text-[#0284C7] dark:text-[#7DD3FC]'
                              }`}
                            >
                              {currentStep.formulaLabel}
                            </div>
                          )}
                          <div
                            className={`font-mono font-bold text-sm sm:text-base whitespace-pre-line ${
                              variant === 'formula'
                                ? 'text-[#3B21A6] dark:text-[#EDE9FE]'
                                : 'text-[#0B5D86] dark:text-[#E0F2FE]'
                            }`}
                          >
                            {currentStep.formula}
                          </div>
                        </div>
                      )}

                      {/* Subtle left-bar note when there is no formula or animation */}
                      {showCalloutInline && (
                        <div
                          className={`mt-5 pl-3.5 py-1 border-l-3 text-sm font-semibold leading-snug ${
                            variant === 'trick'
                              ? 'border-[#FF9600] text-[#92400E] dark:text-[#FDE68A]'
                              : 'border-[#CBD5E1] dark:border-[#3A535E] text-[#475569] dark:text-slate-300'
                          }`}
                        >
                          {currentStep.callout}
                        </div>
                      )}

                      {/* Topic-matched free animation */}
                      {matchedAnimation && (
                        <TopicAnimationCard animation={matchedAnimation} />
                      )}

                      {/* Optional details kept tucked away so cards stay airy and uncrowded */}
                      {(hasWorkedSteps || hasTip) && (
                        <div className="mt-5 pt-4 border-t border-[#F1F5F9] dark:border-[#24363F]">
                          <div className="flex flex-wrap gap-2">
                            {hasWorkedSteps && (
                              <button
                                type="button"
                                onClick={() => setShowSteps((v) => !v)}
                                aria-expanded={showSteps}
                                className={`min-h-[44px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                                  showSteps
                                    ? 'bg-[#E6FBF9] dark:bg-[#00B8A9]/20 text-[#0F766E] dark:text-[#5EEAD4]'
                                    : 'bg-[#F8FAFC] dark:bg-[#131F24] text-[#475569] dark:text-slate-300 hover:bg-[#F1F5F9] dark:hover:bg-[#24363F]'
                                }`}
                              >
                                <ListChecks className="w-3.5 h-3.5" />
                                <span>{showSteps ? 'Hide steps' : 'Show steps'}</span>
                                <ChevronDown
                                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                    showSteps ? 'rotate-180' : ''
                                  }`}
                                />
                              </button>
                            )}
                            {hasTip && (
                              <button
                                type="button"
                                onClick={() => setShowTip((v) => !v)}
                                aria-expanded={showTip}
                                className={`min-h-[44px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                                  showTip
                                    ? 'bg-[#FFF7ED] dark:bg-[#FF9600]/20 text-[#B45309] dark:text-[#FCD34D]'
                                    : 'bg-[#F8FAFC] dark:bg-[#131F24] text-[#475569] dark:text-slate-300 hover:bg-[#F1F5F9] dark:hover:bg-[#24363F]'
                                }`}
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                                <span>{showTip ? 'Hide tip' : 'Quick tip'}</span>
                                <ChevronDown
                                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                    showTip ? 'rotate-180' : ''
                                  }`}
                                />
                              </button>
                            )}
                          </div>

                          <AnimatePresence initial={false}>
                            {showSteps && hasWorkedSteps && currentStep.workedSteps && (
                              <motion.div
                                initial={{opacity: 0, height: 0}}
                                animate={{opacity: 1, height: 'auto'}}
                                exit={{opacity: 0, height: 0}}
                                transition={{duration: 0.2}}
                                className="overflow-hidden"
                              >
                                <div className="mt-3 rounded-2xl bg-[#F0FDFA] dark:bg-[#00B8A9]/10 p-4 space-y-2.5">
                                  {currentStep.workedSteps.map((stepLine, idx) => (
                                    <div key={idx} className="flex items-start gap-2.5">
                                      <span className="w-5 h-5 rounded-md bg-[#00B8A9] text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                                        {idx + 1}
                                      </span>
                                      <span className="text-sm font-medium text-[#134E4A] dark:text-teal-100 leading-snug">
                                        {stepLine}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          <AnimatePresence initial={false}>
                            {showTip && hasTip && (
                              <motion.div
                                initial={{opacity: 0, height: 0}}
                                animate={{opacity: 1, height: 'auto'}}
                                exit={{opacity: 0, height: 0}}
                                transition={{duration: 0.2}}
                                className="overflow-hidden"
                              >
                                <div className="mt-3 flex items-center gap-3 rounded-2xl bg-[#FFFBEB] dark:bg-[#FF9600]/10 px-3.5 py-2.5">
                                  <PipMascot mood="idle" size={44} className="shrink-0" />
                                  <p className="text-sm font-medium text-[#78350F] dark:text-[#FDE68A] leading-snug">
                                    {currentStep.tipFromPip}
                                  </p>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* MULTIPLE CHOICE */}
                {currentStep.type === 'mcq' && (
                  <div>
                    <div className="text-xs font-bold text-[#0B77AD] dark:text-[#5FD0FF] mb-2">
                      Multiple choice
                    </div>
                    <h2 className="font-display font-bold text-xl sm:text-2xl text-[#1F2937] dark:text-white leading-snug mb-5">
                      {currentStep.prompt}
                    </h2>
                    <div className="flex flex-col gap-2.5">
                      {currentStep.options.map((opt, idx) => {
                        const isSelected = selectedMcq === idx;
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={!!feedback}
                            onClick={() => {
                              playFeedbackSound('tap', soundEnabled);
                              setSelectedMcq(idx);
                            }}
                            className={`w-full px-4 py-3.5 rounded-2xl border-2 text-left font-semibold text-[15px] flex items-center gap-3 cursor-pointer min-h-[54px] transition-colors ${
                              isSelected
                                ? 'bg-[#E6F6FF] dark:bg-[#1CB0F6]/20 border-[#1CB0F6] text-[#0B5D86] dark:text-[#7DD3FC]'
                                : 'bg-white dark:bg-[#1B2B32] border-[#E5E7EB] dark:border-[#2B4049] text-[#1F2937] dark:text-white hover:bg-[#F8FAFC] dark:hover:bg-[#22353E]'
                            }`}
                          >
                            <span
                              className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 tabular-nums transition-colors ${
                                isSelected
                                  ? 'bg-[#1CB0F6] text-white'
                                  : 'bg-[#F1F5F9] dark:bg-[#24363F] text-[#64748B] dark:text-slate-300'
                              }`}
                            >
                              {idx + 1}
                            </span>
                            <span className="leading-snug">{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* FILL IN THE BLANK */}
                {currentStep.type === 'fill-blank' && (
                  <div>
                    <div className="text-xs font-extrabold text-[#FF9600] mb-1.5">
                      Fill in the blank
                    </div>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#3C3C3C] dark:text-white leading-relaxed mb-7">
                      {currentStep.promptBefore}
                      <span
                        className={`inline-flex items-center justify-center min-w-[120px] px-3 mx-1 h-10 rounded-xl border-b-4 align-middle text-xl transition-colors ${
                          selectedBlank
                            ? 'bg-[#DDF4FF] dark:bg-[#1CB0F6]/25 border-[#1CB0F6] text-[#1899D6] dark:text-[#38BDF8]'
                            : 'bg-[#F7F7F7] dark:bg-[#1B2B32] border-[#D4D4D4] dark:border-[#2F4651] text-transparent'
                        }`}
                      >
                        {selectedBlank ?? 'blank'}
                      </span>
                      {currentStep.promptAfter}
                    </h2>

                    <div className="grid grid-cols-2 gap-3">
                      {currentStep.wordBank.map((word) => {
                        const isSelected = selectedBlank === word;
                        return (
                          <button
                            key={word}
                            type="button"
                            disabled={!!feedback}
                            onClick={() => {
                              playFeedbackSound('tap', soundEnabled);
                              setSelectedBlank(word);
                            }}
                            className={`btn-3d h-13 px-4 rounded-2xl border-2 font-bold text-base cursor-pointer ${
                              isSelected
                                ? 'bg-[#DDF4FF] dark:bg-[#1CB0F6]/20 border-[#1CB0F6] text-[#1899D6] dark:text-[#38BDF8] shadow-[0_4px_0_#1899D6]'
                                : 'bg-white dark:bg-[#1B2B32] border-[#E5E5E5] dark:border-[#2F4651] text-[#3C3C3C] dark:text-white shadow-[0_4px_0_#E5E5E5] dark:shadow-[0_4px_0_#0F1A1E]'
                            }`}
                          >
                            {word}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* TRUE / FALSE */}
                {currentStep.type === 'true-false' && (
                  <div>
                    <div className="text-xs font-bold text-[#6D28D9] dark:text-[#C4B5FD] mb-2">
                      True or false
                    </div>
                    <div className="rounded-3xl border border-[#E5E7EB] dark:border-[#2B4049] bg-white dark:bg-[#1B2B32] p-6 mb-5 shadow-sm">
                      <h2 className="font-display font-bold text-xl sm:text-2xl text-[#1F2937] dark:text-white leading-snug">
                        {currentStep.statement}
                      </h2>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {[
                        {label: 'True', value: true},
                        {label: 'False', value: false},
                      ].map((opt) => {
                        const isSelected = selectedTf === opt.value;
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            disabled={!!feedback}
                            onClick={() => {
                              playFeedbackSound('tap', soundEnabled);
                              setSelectedTf(opt.value);
                            }}
                            className={`h-16 rounded-2xl border-2 font-display font-bold text-lg cursor-pointer transition-colors ${
                              isSelected
                                ? 'bg-[#E6F6FF] dark:bg-[#1CB0F6]/20 border-[#1CB0F6] text-[#0B5D86] dark:text-[#7DD3FC]'
                                : 'bg-white dark:bg-[#1B2B32] border-[#E5E7EB] dark:border-[#2B4049] text-[#1F2937] dark:text-white hover:bg-[#F8FAFC] dark:hover:bg-[#22353E]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* TAP TO MATCH PAIRS */}
                {currentStep.type === 'match-pairs' && (
                  <div>
                    <div className="text-xs font-extrabold text-[#58CC02] mb-1.5">
                      Tap to match pairs
                    </div>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#3C3C3C] dark:text-white leading-snug mb-6">
                      {currentStep.prompt}
                    </h2>

                    <div className={`grid grid-cols-2 gap-3 ${mismatchFlash ? 'animate-shake' : ''}`}>
                      <div className="flex flex-col gap-3">
                        {currentStep.pairs.map((pair) => {
                          const isMatched = matchedIds.includes(pair.id);
                          const isSelected = selectedLeft === pair.id;
                          return (
                            <button
                              key={`l-${pair.id}`}
                              type="button"
                              disabled={isMatched || !!feedback}
                              onClick={() => handlePairSelect('left', pair.id, currentStep)}
                              className={`btn-3d min-h-[58px] px-3 py-2 rounded-2xl border-2 font-bold text-sm text-center cursor-pointer ${
                                isMatched
                                  ? 'bg-[#D7FFB8] dark:bg-[#58CC02]/20 border-[#89E219] text-[#46A302] dark:text-[#89E219] opacity-70 shadow-none'
                                  : isSelected
                                    ? mismatchFlash
                                      ? 'bg-[#FFDFE0] dark:bg-[#FF4B4B]/25 border-[#FF4B4B] text-[#D93636] dark:text-[#FF8585] shadow-[0_4px_0_#FF4B4B]'
                                      : 'bg-[#DDF4FF] dark:bg-[#1CB0F6]/20 border-[#1CB0F6] text-[#1899D6] dark:text-[#38BDF8] shadow-[0_4px_0_#1899D6]'
                                    : 'bg-white dark:bg-[#1B2B32] border-[#E5E5E5] dark:border-[#2F4651] text-[#3C3C3C] dark:text-white shadow-[0_4px_0_#E5E5E5] dark:shadow-[0_4px_0_#0F1A1E]'
                              }`}
                            >
                              {pair.left}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex flex-col gap-3">
                        {shuffledRightPairs.map((pair) => {
                          const isMatched = matchedIds.includes(pair.id);
                          const isSelected = selectedRight === pair.id;
                          return (
                            <button
                              key={`r-${pair.id}`}
                              type="button"
                              disabled={isMatched || !!feedback}
                              onClick={() => handlePairSelect('right', pair.id, currentStep)}
                              className={`btn-3d min-h-[58px] px-3 py-2 rounded-2xl border-2 font-bold text-sm text-center cursor-pointer ${
                                isMatched
                                  ? 'bg-[#D7FFB8] dark:bg-[#58CC02]/20 border-[#89E219] text-[#46A302] dark:text-[#89E219] opacity-70 shadow-none'
                                  : isSelected
                                    ? mismatchFlash
                                      ? 'bg-[#FFDFE0] dark:bg-[#FF4B4B]/25 border-[#FF4B4B] text-[#D93636] dark:text-[#FF8585] shadow-[0_4px_0_#FF4B4B]'
                                      : 'bg-[#DDF4FF] dark:bg-[#1CB0F6]/20 border-[#1CB0F6] text-[#1899D6] dark:text-[#38BDF8] shadow-[0_4px_0_#1899D6]'
                                    : 'bg-white dark:bg-[#1B2B32] border-[#E5E5E5] dark:border-[#2F4651] text-[#3C3C3C] dark:text-white shadow-[0_4px_0_#E5E5E5] dark:shadow-[0_4px_0_#0F1A1E]'
                              }`}
                            >
                              {pair.right}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Exam-style Bilingual (English + Amharic) Hints */}
          <AnimatePresence>
            {showAmharicHints && (
              <motion.div
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: 8}}
                className="mt-4 rounded-2xl border-2 border-[#84D8FF] dark:border-[#1CB0F6]/50 bg-[#F0F9FF] dark:bg-[#142B38] p-3.5 space-y-2"
              >
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold text-[#1899D6] dark:text-[#5FD0FF]">
                  <Languages className="w-3.5 h-3.5" />
                  <span>Exam Bilingual Hints (English · አማርኛ)</span>
                </div>
                {bilingualHints.length === 0 ? (
                  <p className="text-xs font-semibold text-[#555555] dark:text-slate-300">
                    Read the key word carefully and eliminate wrong options first (መጀመሪያ የተሳሳቱትን አስወግድ).
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {bilingualHints.map((h) => (
                      <div
                        key={h.termEn}
                        className="text-xs font-semibold text-[#3C3C3C] dark:text-slate-100 leading-snug"
                      >
                        <span className="font-extrabold capitalize text-[#0B5D86] dark:text-[#BAE6FD]">
                          {h.termEn} ({h.termAm}):
                        </span>{' '}
                        {h.meaningAm}
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Bottom Action Bar (replaced smoothly by Feedback Drawer after checking) */}
      {!feedback && currentStep?.type !== 'match-pairs' && (
        <footer className="fixed bottom-0 left-0 right-0 bg-white dark:bg-[#131F24] border-t-2 border-[#E5E5E5] dark:border-[#24363F] px-4 sm:px-6 py-4 pb-safe">
          <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={advanceNext}
              className="hidden sm:inline-flex text-sm font-bold text-[#777777] dark:text-slate-400 hover:text-[#3C3C3C] dark:hover:text-white px-4 h-12 rounded-2xl cursor-pointer"
            >
              Skip
            </button>
            <button
              type="button"
              disabled={!canCheck}
              onClick={handleCheck}
              className="btn-3d btn-3d-green w-full sm:w-auto sm:min-w-[200px] h-13 rounded-2xl font-display font-bold text-base cursor-pointer"
            >
              {currentStep?.type === 'concept' ? 'Got it, next' : 'Check Answer'}
            </button>
          </div>
        </footer>
      )}

      {/* Instant Slide-Up Feedback Drawer */}
      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{y: '100%'}}
            animate={{y: 0}}
            exit={{y: '100%'}}
            transition={{type: 'spring', stiffness: 320, damping: 30}}
            className={`fixed bottom-0 left-0 right-0 z-50 px-4 sm:px-6 py-5 pb-safe border-t-2 ${
              feedback.correct
                ? 'bg-[#D7FFB8] border-[#89E219] dark:bg-[#1E3512] dark:border-[#46A302]'
                : 'bg-[#FFDFE0] border-[#FF9E9E] dark:bg-[#3A191B] dark:border-[#9E3434]'
            }`}
          >
            <div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <PipMascot
                  mood={feedback.correct ? 'cheering' : 'thinking'}
                  size={74}
                  className="shrink-0 hidden sm:inline-flex"
                />
                <div>
                  <div
                    className={`flex items-center gap-2 font-display font-bold text-xl ${
                      feedback.correct
                        ? 'text-[#46A302] dark:text-[#89E219]'
                        : 'text-[#D93636] dark:text-[#FF8A8A]'
                    }`}
                  >
                    {feedback.correct ? (
                      <CheckCircle2 className="w-6 h-6 shrink-0" />
                    ) : (
                      <XCircle className="w-6 h-6 shrink-0" />
                    )}
                    <span>{feedback.headline}</span>
                  </div>
                  <p
                    className={`text-sm font-bold mt-1 max-w-xl leading-snug ${
                      feedback.correct
                        ? 'text-[#397F02] dark:text-[#C5F39C]'
                        : 'text-[#A62828] dark:text-[#FFC4C4]'
                    }`}
                  >
                    {feedback.explanation}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={advanceNext}
                className={`btn-3d w-full sm:w-auto sm:min-w-[180px] h-13 rounded-2xl font-display font-bold text-base cursor-pointer shrink-0 ${
                  feedback.correct ? 'btn-3d-green' : 'btn-3d-red'
                }`}
              >
                {feedback.correct ? 'Continue' : 'Got it'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Out of Hearts Modal */}
      <AnimatePresence>
        {isOutOfHearts && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{scale: 0.9, opacity: 0}}
              animate={{scale: 1, opacity: 1}}
              className="w-full max-w-sm bg-white dark:bg-[#1B2B32] rounded-3xl p-6 text-center"
            >
              <PipMascot mood="thinking" size={110} />
              <h3 className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white mt-1">
                Out of hearts!
              </h3>
              <p className="text-sm font-semibold text-[#777777] dark:text-slate-400 mt-1.5 mb-6">
                Refill your hearts to keep going, or unlock unlimited hearts with Nimo Plus.
              </p>
              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  disabled={gems < 50}
                  onClick={onRefillHearts}
                  className="btn-3d btn-3d-blue w-full h-12 rounded-2xl font-display font-bold text-sm cursor-pointer"
                >
                  Refill Hearts · 50 Gems
                </button>
                <button
                  type="button"
                  onClick={onGoPlus}
                  className="btn-3d btn-3d-purple w-full h-12 rounded-2xl font-display font-bold text-sm cursor-pointer"
                >
                  Get Unlimited Hearts
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-3d btn-3d-white w-full h-11 rounded-2xl font-bold text-sm cursor-pointer"
                >
                  Back to Roadmap
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Exit Confirm Sheet */}
      <AnimatePresence>
        {exitConfirm && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setExitConfirm(false)}
          >
            <motion.div
              initial={{scale: 0.92, opacity: 0}}
              animate={{scale: 1, opacity: 1}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-white dark:bg-[#1B2B32] rounded-3xl p-6 text-center"
            >
              <PipMascot mood="thinking" size={100} />
              <h3 className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white mt-1">
                Wait — keep going?
              </h3>
              <p className="text-sm font-semibold text-[#777777] dark:text-slate-400 mt-1 mb-6">
                If you leave now, your progress in this lesson won’t be saved.
              </p>
              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => setExitConfirm(false)}
                  className="btn-3d btn-3d-blue w-full h-12 rounded-2xl font-display font-bold text-sm cursor-pointer"
                >
                  Keep Learning
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-3d btn-3d-white w-full h-11 rounded-2xl font-bold text-sm text-[#FF4B4B] cursor-pointer"
                >
                  End Lesson
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contextual AI Tutor Drawer right on every lesson card */}
      <LessonAiDrawer
        open={aiDrawerOpen}
        uid={uid}
        isPlus={isPlus}
        courseTitle={courseTitle}
        courseSubject={courseSubject}
        unit={unit}
        lesson={lesson}
        step={currentStep}
        onGoPlus={onGoPlus}
        onClose={() => setAiDrawerOpen(false)}
      />
    </div>
  );
}
