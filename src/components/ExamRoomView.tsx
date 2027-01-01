import {useEffect, useMemo, useState} from 'react';
import confetti from 'canvas-confetti';
import {AnimatePresence, motion} from 'framer-motion';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Crown,
  FileText,
  Lock,
  Play,
  RotateCcw,
  Target,
  Trophy,
  XCircle,
} from 'lucide-react';
import {PAST_EXAMS} from '../data/exams';
import {getGradeFromCourseId} from '../lib/socialSync';
import {AppState, ExamAttempt, ExamSet, GradeLevel} from '../types';
import {mergeExamsById} from '../utils/merge';
import {getSubscriptionStatus} from '../utils/storage';
import {PipMascot} from './PipMascot';

interface ExamRoomViewProps {
  state: AppState;
  customExams?: ExamSet[];
  onGoPlus: () => void;
  onCompleteExam: (attempt: ExamAttempt, xpBonus: number) => void;
  onOpenMistakeReview?: () => void;
}

const GRADES: GradeLevel[] = [9, 10, 11, 12];

const ACCENT_MAP: Record<ExamSet['accent'], {bg: string; text: string; ring: string}> = {
  blue: {
    bg: 'bg-[#DDF4FF] dark:bg-[#1CB0F6]/20',
    text: 'text-[#1899D6] dark:text-[#5FD0FF]',
    ring: 'border-[#84D8FF] dark:border-[#1CB0F6]/50',
  },
  purple: {
    bg: 'bg-[#EFEAFF] dark:bg-[#7B5CFF]/25',
    text: 'text-[#5E3FE0] dark:text-[#C5B7FF]',
    ring: 'border-[#C9BCFF] dark:border-[#7B5CFF]/50',
  },
  teal: {
    bg: 'bg-[#CCFBF1] dark:bg-[#0D9488]/25',
    text: 'text-[#0F766E] dark:text-[#5EEAD4]',
    ring: 'border-[#5EEAD4] dark:border-[#0D9488]/50',
  },
  green: {
    bg: 'bg-[#D7FFB8] dark:bg-[#58CC02]/20',
    text: 'text-[#46A302] dark:text-[#89E219]',
    ring: 'border-[#89E219] dark:border-[#58CC02]/50',
  },
  orange: {
    bg: 'bg-[#FFF4D6] dark:bg-[#FF9600]/20',
    text: 'text-[#D97706] dark:text-[#FFC800]',
    ring: 'border-[#FFC800]/60 dark:border-[#FF9600]/50',
  },
};

export function ExamRoomView({
  state,
  customExams = [],
  onGoPlus,
  onCompleteExam,
  onOpenMistakeReview,
}: ExamRoomViewProps) {
  const subStatus = getSubscriptionStatus(state.isPlus, state.plusExpiresAt);
  const [mode, setMode] = useState<'practice' | 'exam'>('practice');
  const [gradeFilter, setGradeFilter] = useState<GradeLevel>(() =>
    getGradeFromCourseId(state.activeCourseId),
  );
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [activeExam, setActiveExam] = useState<ExamSet | null>(null);
  const [activeMode, setActiveMode] = useState<'practice' | 'exam'>('practice');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const allExams = useMemo(() => mergeExamsById(PAST_EXAMS, customExams), [customExams]);
  const gradeExams = useMemo(
    () => allExams.filter((e) => e.grade === gradeFilter),
    [allExams, gradeFilter],
  );
  const availableSubjects = useMemo(
    () => Array.from(new Set(gradeExams.map((e) => e.subject))).sort(),
    [gradeExams],
  );
  const filteredExams = useMemo(
    () =>
      gradeExams.filter((e) => {
        if (subjectFilter !== 'all' && e.subject !== subjectFilter) return false;
        return true;
      }),
    [gradeExams, subjectFilter],
  );

  // Best saved score per exam paper
  const bestByExam = useMemo(() => {
    const map = new Map<string, ExamAttempt>();
    for (const a of state.examHistory) {
      const prev = map.get(a.examId);
      if (!prev || a.percent > prev.percent) {
        map.set(a.examId, a);
      }
    }
    return map;
  }, [state.examHistory]);

  const progressStats = useMemo(() => {
    const attempts = state.examHistory;
    const gradeDone = gradeExams.filter((e) => bestByExam.has(e.id)).length;
    const gradeTotal = gradeExams.length;
    const gradePct = gradeTotal === 0 ? 0 : Math.round((gradeDone / gradeTotal) * 100);
    if (attempts.length === 0) {
      return {score: 0, avgPercent: 0, uniqueCompleted: 0, gradeDone, gradeTotal, gradePct};
    }
    const avgPercent = Math.round(
      attempts.reduce((acc, a) => acc + a.percent, 0) / attempts.length,
    );
    const uniqueCompleted = bestByExam.size;
    const coverageBonus = Math.min(20, uniqueCompleted * 4);
    const score = Math.min(100, Math.round(avgPercent * 0.8 + coverageBonus));
    return {score, avgPercent, uniqueCompleted, gradeDone, gradeTotal, gradePct};
  }, [state.examHistory, gradeExams, bestByExam]);

  useEffect(() => {
    setSubjectFilter('all');
  }, [gradeFilter]);

  // Timer ONLY runs in Exam Mode
  useEffect(() => {
    if (!activeExam || submitted || activeMode !== 'exam') return;
    if (secondsLeft <= 0) {
      finishExam(activeExam, answers);
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeExam, submitted, secondsLeft, activeMode]);

  const startExam = (exam: ExamSet, chosenMode: 'practice' | 'exam') => {
    setActiveExam(exam);
    setActiveMode(chosenMode);
    setAnswers({});
    setRevealedIds({});
    setCurrentIdx(0);
    setSecondsLeft(exam.durationMin * 60);
    setSubmitted(false);
  };

  const finishExam = (exam: ExamSet, finalAnswers: Record<string, number>) => {
    const score = exam.questions.reduce(
      (acc, q) => acc + (finalAnswers[q.id] === q.correctIndex ? 1 : 0),
      0,
    );
    const total = exam.questions.length;
    const percent = Math.round((score / total) * 100);
    const xpBonus = Math.max(15, score * (activeMode === 'exam' ? 14 : 10));

    setSubmitted(true);
    onCompleteExam(
      {
        examId: exam.id,
        title: `${exam.title} (${activeMode === 'exam' ? 'Exam' : 'Practice'})`,
        score,
        total,
        percent,
        date: new Date().toLocaleDateString(undefined, {month: 'short', day: 'numeric'}),
      },
      xpBonus,
    );

    if (percent >= 75) {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: {y: 0.6},
        colors: ['#58CC02', '#FFC800', '#1CB0F6', '#7B5CFF'],
      });
    }
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // ---- ACTIVE RUNNER (Practice Mode or Exam Mode) ----
  if (activeExam) {
    const q = activeExam.questions[currentIdx];
    const total = activeExam.questions.length;
    const pickedIdx = answers[q.id];
    const isRevealed = activeMode === 'practice' && Boolean(revealedIds[q.id]);
    const isCorrectNow = pickedIdx === q.correctIndex;
    const score = activeExam.questions.reduce(
      (acc, item) => acc + (answers[item.id] === item.correctIndex ? 1 : 0),
      0,
    );
    const percent = Math.round((score / total) * 100);

    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-5 pb-12">
        <div className="flex items-center justify-between gap-3 mb-5">
          <button
            type="button"
            onClick={() => setActiveExam(null)}
            className="btn-3d btn-3d-white px-4 h-10 rounded-xl font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Exam Room</span>
          </button>

          {!submitted && activeMode === 'exam' ? (
            <div
              className={`inline-flex items-center gap-1.5 px-3.5 h-10 rounded-xl border-2 font-mono font-bold text-sm tabular-nums ${
                secondsLeft <= 60
                  ? 'border-[#FF4B4B] bg-[#FFDFE0] dark:bg-[#3A191B] text-[#D93636] dark:text-[#FF8585]'
                  : 'border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] text-[#3C3C3C] dark:text-white'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>{formatTimer(secondsLeft)}</span>
            </div>
          ) : !submitted ? (
            <span className="text-xs font-extrabold px-3 h-9 inline-flex items-center rounded-xl bg-[#DDF4FF] dark:bg-[#1CB0F6]/20 text-[#1899D6] dark:text-[#5FD0FF]">
              Practice Mode · Untimed
            </span>
          ) : null}
        </div>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key={q.id}
              initial={{opacity: 0, x: 20}}
              animate={{opacity: 1, x: 0}}
              exit={{opacity: 0, x: -20}}
              transition={{duration: 0.2}}
              className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-5 sm:p-7"
            >
              <div className="flex items-center justify-between text-xs font-bold text-[#777777] dark:text-slate-400 mb-2">
                <span>
                  {activeExam.subject} · {activeExam.year}
                </span>
                <span className="tabular-nums">
                  Question {currentIdx + 1} / {total}
                </span>
              </div>
              <div className="h-3 rounded-full bg-[#E5E5E5] dark:bg-[#24363F] overflow-hidden mb-6">
                <motion.div
                  className={`h-full rounded-full ${activeMode === 'exam' ? 'bg-[#7B5CFF]' : 'bg-[#1CB0F6]'}`}
                  initial={false}
                  animate={{width: `${((currentIdx + 1) / total) * 100}%`}}
                />
              </div>

              <h2 className="font-display font-bold text-xl sm:text-2xl text-[#3C3C3C] dark:text-white leading-snug">
                {q.prompt}
              </h2>
              {q.textbookRef && (
                <div className="mt-2 text-xs font-bold text-[#1899D6] dark:text-[#5FD0FF] flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 shrink-0" />
                  <span>{q.textbookRef}</span>
                </div>
              )}

              <div className="mt-6 flex flex-col gap-3">
                {q.options.map((opt, idx) => {
                  const selected = pickedIdx === idx;
                  let style =
                    'border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#131F24] text-[#3C3C3C] dark:text-slate-100 shadow-[0_3px_0_#E5E5E5] dark:shadow-[0_3px_0_#0F1A1E]';
                  if (isRevealed) {
                    if (idx === q.correctIndex) {
                      style =
                        'border-[#58CC02] bg-[#EFFFE2] dark:bg-[#1A3312] text-[#2F7D00] dark:text-[#B8F280] shadow-[0_3px_0_#46A302]';
                    } else if (selected) {
                      style =
                        'border-[#FF4B4B] bg-[#FFDFE0] dark:bg-[#3A191B] text-[#B91C1C] dark:text-[#FF9E9E] shadow-[0_3px_0_#D93636]';
                    }
                  } else if (selected) {
                    style =
                      activeMode === 'exam'
                        ? 'border-[#7B5CFF] bg-[#EFEAFF] dark:bg-[#7B5CFF]/25 text-[#5E3FE0] dark:text-white shadow-[0_3px_0_#7B5CFF]'
                        : 'border-[#1CB0F6] bg-[#DDF4FF] dark:bg-[#1CB0F6]/20 text-[#1899D6] dark:text-white shadow-[0_3px_0_#1899D6]';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={isRevealed}
                      onClick={() => {
                        setAnswers((prev) => ({...prev, [q.id]: idx}));
                        if (activeMode === 'practice') {
                          setRevealedIds((prev) => ({...prev, [q.id]: true}));
                        }
                      }}
                      className={`btn-3d p-4 rounded-2xl border-2 text-left font-bold text-sm sm:text-base flex items-center gap-3 cursor-pointer disabled:cursor-default ${style}`}
                    >
                      <span
                        className={`w-8 h-8 rounded-lg flex items-center justify-center font-display font-bold text-xs shrink-0 ${
                          isRevealed && idx === q.correctIndex
                            ? 'bg-[#58CC02] text-white'
                            : isRevealed && selected
                              ? 'bg-[#FF4B4B] text-white'
                              : selected
                                ? activeMode === 'exam'
                                  ? 'bg-[#7B5CFF] text-white'
                                  : 'bg-[#1CB0F6] text-white'
                                : 'bg-[#F7F7F7] dark:bg-[#1B2B32] text-[#777777] dark:text-slate-400'
                        }`}
                      >
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Instant explanation ONLY in Practice Mode */}
              <AnimatePresence>
                {isRevealed && (
                  <motion.div
                    initial={{opacity: 0, y: 8}}
                    animate={{opacity: 1, y: 0}}
                    className={`mt-5 p-4 rounded-2xl border-2 ${
                      isCorrectNow
                        ? 'bg-[#EFFFE2] dark:bg-[#1A3312] border-[#58CC02]'
                        : 'bg-[#FFDFE0] dark:bg-[#3A191B] border-[#FF4B4B]'
                    }`}
                  >
                    <div
                      className={`flex items-center gap-2 font-display font-bold text-sm ${
                        isCorrectNow ? 'text-[#2F7D00] dark:text-[#89E219]' : 'text-[#B91C1C] dark:text-[#FF8585]'
                      }`}
                    >
                      {isCorrectNow ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 shrink-0" />
                      )}
                      <span>{isCorrectNow ? 'Spot on!' : `Correct answer: ${String.fromCharCode(65 + q.correctIndex)}`}</span>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[#3C3C3C] dark:text-slate-200 mt-1.5 leading-relaxed">
                      {q.explanation}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation dots & controls */}
              <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t-2 border-[#E5E5E5] dark:border-[#24363F]">
                <div
                  className={`flex items-center gap-1.5 ${
                    total > 20
                      ? 'flex-nowrap sm:flex-wrap overflow-x-auto sm:overflow-y-auto sm:max-h-28 pb-1 sm:pr-1 max-w-full sm:max-w-[65%]'
                      : 'flex-wrap'
                  }`}
                >
                  {activeExam.questions.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      className={`w-8 h-8 rounded-lg font-display font-bold text-xs cursor-pointer transition-colors shrink-0 tabular-nums ${
                        idx === currentIdx
                          ? activeMode === 'exam'
                            ? 'bg-[#7B5CFF] text-white'
                            : 'bg-[#1CB0F6] text-white'
                          : answers[item.id] !== undefined
                            ? 'bg-[#D7FFB8] dark:bg-[#58CC02]/25 text-[#3D9C00] dark:text-[#89E219]'
                            : 'bg-[#F7F7F7] dark:bg-[#131F24] text-[#777777] dark:text-slate-400'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  {currentIdx < total - 1 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentIdx((i) => i + 1)}
                      className="btn-3d btn-3d-blue px-6 h-11 rounded-xl font-display font-bold text-sm cursor-pointer"
                    >
                      Next Question
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => finishExam(activeExam, answers)}
                      className="btn-3d btn-3d-green px-6 h-11 rounded-xl font-display font-bold text-sm cursor-pointer"
                    >
                      {activeMode === 'exam' ? 'Submit Exam' : 'Finish & Save Progress'}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="exam-result"
              initial={{opacity: 0, scale: 0.96}}
              animate={{opacity: 1, scale: 1}}
              className="space-y-5"
            >
              <div className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-6 sm:p-8 text-center">
                <PipMascot
                  mood={percent >= 80 ? 'fire' : percent >= 60 ? 'cheering' : 'thinking'}
                  size={136}
                />
                <h2 className="font-display font-bold text-3xl text-[#3C3C3C] dark:text-white mt-2">
                  {percent >= 80
                    ? 'Exam Distinction!'
                    : percent >= 60
                      ? 'Solid Pass!'
                      : 'Great Practice Run!'}
                </h2>
                <p className="text-sm font-bold text-[#777777] dark:text-slate-400 mt-1">
                  {activeExam.title} · {activeMode === 'exam' ? 'Timed Exam' : 'Practice Mode'} · Progress saved!
                </p>

                <div className="grid grid-cols-3 gap-3 max-w-md mx-auto mt-6">
                  <div className="rounded-2xl bg-[#EFEAFF] dark:bg-[#7B5CFF]/20 border-2 border-[#C9BCFF] dark:border-[#7B5CFF]/50 p-3">
                    <div className="text-[11px] font-extrabold text-[#5E3FE0] dark:text-[#C5B7FF]">
                      SCORE
                    </div>
                    <div className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white tabular-nums">
                      {score}/{total}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#D7FFB8] dark:bg-[#58CC02]/20 border-2 border-[#89E219] p-3">
                    <div className="text-[11px] font-extrabold text-[#46A302] dark:text-[#89E219]">
                      PERCENT
                    </div>
                    <div className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white tabular-nums">
                      {percent}%
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#FFFBEB] dark:bg-[#3A2E10] border-2 border-[#FFC800] p-3">
                    <div className="text-[11px] font-extrabold text-[#D97706] dark:text-[#FFC800]">
                      XP BONUS
                    </div>
                    <div className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white tabular-nums">
                      +{Math.max(15, score * (activeMode === 'exam' ? 14 : 10))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap justify-center gap-3 mt-6">
                  <button
                    type="button"
                    onClick={() => startExam(activeExam, activeMode)}
                    className="btn-3d btn-3d-blue px-6 h-11 rounded-2xl font-display font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Retry Paper</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveExam(null)}
                    className="btn-3d btn-3d-white px-6 h-11 rounded-2xl font-display font-bold text-sm cursor-pointer"
                  >
                    Back to Papers
                  </button>
                </div>
              </div>

              <div className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-5 sm:p-6">
                <h3 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white mb-4">
                  Full Answer Explanations
                </h3>
                <div className="flex flex-col gap-4">
                  {activeExam.questions.map((item, idx) => {
                    const picked = answers[item.id];
                    const correct = picked === item.correctIndex;
                    return (
                      <div
                        key={item.id}
                        className={`p-4 rounded-2xl border-2 ${
                          correct
                            ? 'border-[#89E219] bg-[#EFFFE2] dark:bg-[#1A3312]'
                            : 'border-[#FF4B4B] bg-[#FFDFE0] dark:bg-[#3A191B]'
                        }`}
                      >
                        <div className="flex items-start gap-2 font-bold text-sm text-[#3C3C3C] dark:text-white">
                          {correct ? (
                            <CheckCircle2 className="w-4 h-4 text-[#46A302] dark:text-[#89E219] shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-4 h-4 text-[#D93636] dark:text-[#FF8585] shrink-0 mt-0.5" />
                          )}
                          <span>
                            Q{idx + 1}. {item.prompt}
                          </span>
                        </div>
                        <div className="mt-2 text-xs font-extrabold text-[#3C3C3C] dark:text-slate-200">
                          Correct answer: {item.options[item.correctIndex]}
                          {picked !== undefined && !correct && (
                            <span className="text-[#D93636] dark:text-[#FF8585] ml-2">
                              (You picked: {item.options[picked]})
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs font-semibold text-[#555555] dark:text-slate-300 leading-relaxed">
                          {item.explanation}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // ---- MAIN EXAM ROOM HUB (ONLY Practice Mode & Exam Mode + Progress!) ----
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-14">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
        <div>
          <h1 className="font-display font-bold text-3xl text-[#3C3C3C] dark:text-white">
            Exam Room
          </h1>
          <p className="text-sm font-semibold text-[#777777] dark:text-slate-400">
            Practice Mode for instant explanations or Exam Mode for real timed pressure.
          </p>
        </div>

        {/* ONLY TWO MODES */}
        <div className="inline-flex p-1 rounded-2xl bg-[#F7F7F7] dark:bg-[#1B2B32] border-2 border-[#E5E5E5] dark:border-[#2F4651] shrink-0">
          <button
            type="button"
            onClick={() => setMode('practice')}
            className={`px-4 h-10 rounded-xl font-display font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
              mode === 'practice'
                ? 'bg-[#1CB0F6] text-white shadow-[0_2px_0_#1899D6]'
                : 'text-[#777777] dark:text-slate-400'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Practice Mode</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('exam')}
            className={`px-4 h-10 rounded-xl font-display font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
              mode === 'exam'
                ? 'bg-[#7B5CFF] text-white shadow-[0_2px_0_#5E3FE0]'
                : 'text-[#777777] dark:text-slate-400'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Exam Mode</span>
          </button>
        </div>
      </div>

      {/* Saved Progress Summary Card */}
      <div className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-gradient-to-br from-[#F4F1FF] via-white to-[#EEF9FF] dark:from-[#1B2436] dark:via-[#1B2B32] dark:to-[#132934] p-5 sm:p-6 mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#7B5CFF] text-white flex items-center justify-center shadow-[0_3px_0_#5E3FE0] shrink-0">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#5E3FE0] dark:text-[#C5B7FF]">
                Your Exam Progress
              </div>
              <div className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white tabular-nums">
                {progressStats.gradeDone}/{progressStats.gradeTotal} Grade {gradeFilter} Papers Done
              </div>
            </div>
          </div>

          <div className="flex items-center gap-5 shrink-0">
            <div className="text-center">
              <div className="font-display font-bold text-2xl text-[#1CB0F6] tabular-nums">
                {progressStats.uniqueCompleted}
              </div>
              <div className="text-[11px] font-bold text-[#777777] dark:text-slate-400">
                Total Done
              </div>
            </div>
            <div className="text-center">
              <div className="font-display font-bold text-2xl text-[#58CC02] tabular-nums">
                {progressStats.avgPercent}%
              </div>
              <div className="text-[11px] font-bold text-[#777777] dark:text-slate-400">
                Avg Score
              </div>
            </div>
            <div className="text-center">
              <div className="font-display font-bold text-2xl text-[#7B5CFF] tabular-nums">
                {progressStats.score}
              </div>
              <div className="text-[11px] font-bold text-[#777777] dark:text-slate-400">
                Readiness
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 h-3 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#1CB0F6] to-[#7B5CFF]"
            initial={false}
            animate={{width: `${progressStats.gradePct}%`}}
            transition={{type: 'spring', stiffness: 240, damping: 24}}
          />
        </div>

        {onOpenMistakeReview && state.mistakeLog.length > 0 && (
          <div className="mt-4 flex items-center justify-between gap-2 text-xs">
            <span className="font-bold text-[#777777] dark:text-slate-300">
              {state.mistakeLog.length} saved mistake{state.mistakeLog.length === 1 ? '' : 's'} ready to review
            </span>
            <button
              type="button"
              onClick={onOpenMistakeReview}
              className="font-extrabold text-[#5E3FE0] dark:text-[#C5B7FF] hover:underline cursor-pointer"
            >
              Review Mistakes
            </button>
          </div>
        )}
      </div>

      {/* Grade 9–12 Tabs ONLY (NO All Grades button!) */}
      <div className="grid grid-cols-4 gap-1 p-1 bg-[#F7F7F7] dark:bg-[#1B2B32] rounded-2xl mb-4">
        {GRADES.map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGradeFilter(g)}
            className={`py-2.5 rounded-xl font-display font-bold text-xs sm:text-sm cursor-pointer transition-colors ${
              gradeFilter === g
                ? 'bg-white dark:bg-[#24363F] text-[#5E3FE0] dark:text-[#C5B7FF] shadow-sm'
                : 'text-[#777777] dark:text-slate-400 hover:text-[#3C3C3C] dark:hover:text-white'
            }`}
          >
            Grade {g}
          </button>
        ))}
      </div>

      {/* Subject filter */}
      {availableSubjects.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-4 no-scrollbar">
          {['all', ...availableSubjects].map((subj) => (
            <button
              key={subj}
              type="button"
              onClick={() => setSubjectFilter(subj)}
              className={`px-3.5 h-8 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer border transition-colors ${
                subjectFilter === subj
                  ? 'bg-[#3C3C3C] dark:bg-white text-white dark:text-[#131F24] border-transparent'
                  : 'bg-white dark:bg-[#1B2B32] text-[#777777] dark:text-slate-300 border-[#E5E5E5] dark:border-[#2F4651]'
              }`}
            >
              {subj === 'all' ? 'All Subjects' : subj}
            </button>
          ))}
        </div>
      )}

      {/* Papers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredExams.map((exam) => {
          const accent = ACCENT_MAP[exam.accent];
          const best = bestByExam.get(exam.id);
          const locked = !subStatus.active && mode === 'exam';

          return (
            <div
              key={exam.id}
              className={`rounded-3xl border-2 p-5 bg-white dark:bg-[#1B2B32] transition-all flex flex-col justify-between gap-4 ${
                best ? accent.ring : 'border-[#E5E5E5] dark:border-[#2F4651]'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className={`w-11 h-11 rounded-2xl ${accent.bg} ${accent.text} flex items-center justify-center shrink-0`}>
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    {best && (
                      <span className="inline-flex items-center gap-1 px-2.5 h-6 rounded-full bg-[#EFFFE2] dark:bg-[#1A3312] text-[#2F7D00] dark:text-[#89E219] text-[11px] font-extrabold tabular-nums">
                        <Trophy className="w-3 h-3" />
                        Best {best.percent}%
                      </span>
                    )}
                    <span className="px-2.5 h-6 inline-flex items-center rounded-full bg-[#F7F7F7] dark:bg-[#24363F] text-[#777777] dark:text-slate-300 text-[11px] font-bold">
                      {exam.year}
                    </span>
                  </div>
                </div>

                <h3 className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white mt-3 leading-snug">
                  {exam.title}
                </h3>
                <p className="text-xs font-semibold text-[#777777] dark:text-slate-400 mt-1">
                  Grade {exam.grade} · {exam.subject} · {exam.questions.length} questions
                  {exam.sourceType === 'past-exam' ? ' · Past Paper' : ''}
                  {mode === 'exam' ? ` · ${exam.durationMin} min` : ' · Instant feedback'}
                </p>

                {best && (
                  <div className="mt-3 h-2 rounded-full bg-[#E5E5E5] dark:bg-[#24363F] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${best.percent >= 75 ? 'bg-[#58CC02]' : 'bg-[#FF9600]'}`}
                      style={{width: `${best.percent}%`}}
                    />
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                {locked ? (
                  <button
                    type="button"
                    onClick={onGoPlus}
                    className="btn-3d btn-3d-purple w-full h-11 rounded-2xl font-display font-bold text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Unlock Timed Exam Mode · Nimo Plus</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => startExam(exam, mode)}
                    className={`btn-3d w-full h-11 rounded-2xl font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer ${
                      mode === 'exam' ? 'btn-3d-purple' : 'btn-3d-blue'
                    }`}
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>
                      {best
                        ? `Retake (${mode === 'exam' ? 'Exam' : 'Practice'})`
                        : `Start ${mode === 'exam' ? 'Exam' : 'Practice'}`}
                    </span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {!subStatus.active && mode === 'exam' && (
        <div className="mt-6 rounded-3xl border-2 border-[#C9BCFF] dark:border-[#7B5CFF]/50 bg-[#EFEAFF] dark:bg-[#7B5CFF]/15 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Crown className="w-7 h-7 text-[#7B5CFF] shrink-0" />
            <div>
              <div className="font-display font-bold text-base text-[#3C3C3C] dark:text-white">
                Timed Exam Simulation requires Nimo Plus
              </div>
              <p className="text-xs font-semibold text-[#555555] dark:text-slate-300">
                Practice Mode is free for everyone. Upgrade via Telebirr or CBE for timed simulations & unlimited hearts.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onGoPlus}
            className="btn-3d btn-3d-purple px-5 h-10 rounded-xl font-display font-bold text-xs cursor-pointer shrink-0"
          >
            View Plans
          </button>
        </div>
      )}

      {/* Recent Saved Attempts */}
      {state.examHistory.length > 0 && (
        <div className="mt-8">
          <h2 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white mb-3">
            Recent Attempts
          </h2>
          <div className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] divide-y-2 divide-[#E5E5E5] dark:divide-[#24363F] overflow-hidden">
            {state.examHistory.slice(0, 6).map((item, idx) => (
              <div
                key={`${item.examId}-${idx}`}
                className="px-4 py-3 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="font-bold text-sm text-[#3C3C3C] dark:text-white truncate">
                    {item.title}
                  </div>
                  <div className="text-[11px] font-semibold text-[#777777] dark:text-slate-400">
                    {item.date} · {item.score}/{item.total} correct
                  </div>
                </div>
                <span
                  className={`font-display font-bold text-base tabular-nums shrink-0 ${
                    item.percent >= 75
                      ? 'text-[#58CC02]'
                      : item.percent >= 50
                        ? 'text-[#FF9600]'
                        : 'text-[#FF4B4B]'
                  }`}
                >
                  {item.percent}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
