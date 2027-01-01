import {useMemo, useState} from 'react';
import confetti from 'canvas-confetti';
import {AnimatePresence, motion} from 'framer-motion';
import {
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Crown,
  FileText,
  Flame,
  Lock,
  Play,
  Sparkles,
  Star,
  Trophy,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import {DAILY_QUESTS} from '../data/community';
import {COURSES, getCourseById} from '../data/curriculum';
import {
  AppState,
  Course,
  CurriculumUnit,
  Lesson,
  TabId,
} from '../types';
import {mergeCoursesById} from '../utils/merge';
import {getSubscriptionStatus} from '../utils/storage';
import {PipMascot} from './PipMascot';
import {TOPIC_ANIMATIONS, TopicAnimationCard} from './TopicAnimationCard';

const FORMULA_SHEETS: Array<{subject: string; accent: string; items: Array<{label: string; expr: string}>}> = [
  {
    subject: 'Physics (G9–G12)',
    accent: 'text-[#1899D6] dark:text-[#5FD0FF]',
    items: [
      {label: 'Kinematics', expr: 'v² = u² + 2as  ·  s = ut + ½at²'},
      {label: 'Projectile Range', expr: 'R = (v₀² sin 2θ) / g'},
      {label: 'Energy & Work', expr: 'KE = ½mv²  ·  PE = mgh  ·  W = Fd cos θ'},
      {label: 'Ohm & Circuits', expr: 'V = IR  ·  1/R_p = 1/R₁ + 1/R₂'},
      {label: 'Waves & Induction', expr: 'v = fλ  ·  ε = -N (ΔΦ / Δt)'},
    ],
  },
  {
    subject: 'Mathematics (G9–G12)',
    accent: 'text-[#5E3FE0] dark:text-[#C5B7FF]',
    items: [
      {label: 'Infinite Geometric Series', expr: 'S∞ = a₁ / (1 − r),  |r| < 1'},
      {label: 'Key Trig Limit', expr: 'lim(x→0) sin(kx)/x = k'},
      {label: 'Power & Chain Rule', expr: 'd/dx(xⁿ) = nxⁿ⁻¹  ·  d/dx(eᵏˣ) = keᵏˣ'},
      {label: '2×2 Determinant', expr: 'det[[a,b],[c,d]] = ad − bc'},
      {label: 'Natural Sum', expr: '1 + 2 + … + n = n(n + 1) / 2'},
    ],
  },
  {
    subject: 'Chemistry (G9–G12)',
    accent: 'text-[#0F766E] dark:text-[#5EEAD4]',
    items: [
      {label: 'Moles & Concentration', expr: 'n = m / M  ·  C = n / V'},
      {label: 'Strong Acid pH', expr: 'pH = −log₁₀[H⁺]  ·  pH + pOH = 14'},
      {label: 'Ideal Gas Law', expr: 'PV = nRT  (Charles: V ∝ T)'},
      {label: 'Electrochemistry', expr: 'AN OX (Anode = Oxidation) · RED CAT'},
    ],
  },
  {
    subject: 'Biology & Economics',
    accent: 'text-[#46A302] dark:text-[#89E219]',
    items: [
      {label: 'Photosynthesis', expr: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂'},
      {label: 'DNA / RNA Pairing', expr: 'DNA: A–T, C–G  ·  mRNA: A–U, C–G'},
      {label: 'GDP Deflator', expr: '(Nominal GDP / Real GDP) × 100'},
      {label: 'Market Equilibrium', expr: 'Qd = Qs  ·  Elastic if |Ed| > 1'},
    ],
  },
];

interface RoadmapViewProps {
  state: AppState;
  customCourses?: Course[];
  onStartLesson: (lesson: Lesson, unit: CurriculumUnit) => void;
  onNavigateTab: (tab: TabId) => void;
  onClaimChest: (chestId: string, xpBonus: number, gemBonus: number) => void;
  onOpenStudyLab?: () => void;
}

const UNIT_STYLES: Record<
  CurriculumUnit['color'],
  {bannerBg: string; bannerShadow: string; nodeBg: string; nodeShadow: string; ring: string; text: string; pathColor: string}
> = {
  green: {
    bannerBg: 'bg-[#58CC02]',
    bannerShadow: 'shadow-[0_4px_0_#46A302]',
    nodeBg: 'bg-[#58CC02]',
    nodeShadow: 'shadow-[0_6px_0_#46A302]',
    ring: 'border-[#58CC02]',
    text: 'text-[#46A302]',
    pathColor: '#58CC02',
  },
  blue: {
    bannerBg: 'bg-[#1CB0F6]',
    bannerShadow: 'shadow-[0_4px_0_#1899D6]',
    nodeBg: 'bg-[#1CB0F6]',
    nodeShadow: 'shadow-[0_6px_0_#1899D6]',
    ring: 'border-[#1CB0F6]',
    text: 'text-[#1899D6]',
    pathColor: '#1CB0F6',
  },
  orange: {
    bannerBg: 'bg-[#FF9600]',
    bannerShadow: 'shadow-[0_4px_0_#D97706]',
    nodeBg: 'bg-[#FF9600]',
    nodeShadow: 'shadow-[0_6px_0_#D97706]',
    ring: 'border-[#FF9600]',
    text: 'text-[#D97706]',
    pathColor: '#FF9600',
  },
  purple: {
    bannerBg: 'bg-[#7B5CFF]',
    bannerShadow: 'shadow-[0_4px_0_#5E3FE0]',
    nodeBg: 'bg-[#7B5CFF]',
    nodeShadow: 'shadow-[0_6px_0_#5E3FE0]',
    ring: 'border-[#7B5CFF]',
    text: 'text-[#5E3FE0]',
    pathColor: '#7B5CFF',
  },
  teal: {
    bannerBg: 'bg-[#0D9488]',
    bannerShadow: 'shadow-[0_4px_0_#0F766E]',
    nodeBg: 'bg-[#0D9488]',
    nodeShadow: 'shadow-[0_6px_0_#0F766E]',
    ring: 'border-[#0D9488]',
    text: 'text-[#0F766E]',
    pathColor: '#0D9488',
  },
};

const PIP_QUIPS = [
  'Tap me anytime! Ready to crush today’s unit?',
  'Open Formulas & Animations for visual textbook tricks!',
  'Small daily streaks beat cramming before exams every time.',
  'Looking sharp! Keep that streak burning bright.',
  'Got Nimo Plus? Try a timed paper in the Exam Room!',
];

// S-curve horizontal offsets (in px)
const S_OFFSETS = [0, 56, 84, 34, -46, -80, -34];

interface UnitTextbookQuestion {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  sourceLabel: string;
}

function pickUnitTextbookQuestion(unit: CurriculumUnit): UnitTextbookQuestion | null {
  const bossLessons = unit.lessons.filter((l) => l.kind === 'boss');
  const orderedLessons = [
    ...bossLessons,
    ...unit.lessons.filter((l) => l.kind !== 'boss').slice().reverse(),
  ];
  for (const lesson of orderedLessons) {
    const candidates = lesson.steps.filter(
      (s) => s.type === 'mcq' || s.type === 'true-false',
    );
    const chosen = candidates[candidates.length - 1];
    if (chosen) {
      if (chosen.type === 'mcq') {
        return {
          prompt: chosen.prompt,
          options: chosen.options,
          correctIndex: chosen.correctIndex,
          explanation: chosen.explanation,
          sourceLabel: `Unit ${unit.unitNumber} · ${lesson.title}`,
        };
      }
      return {
        prompt: chosen.statement,
        options: ['True', 'False'],
        correctIndex: chosen.correctAnswer ? 0 : 1,
        explanation: chosen.explanation,
        sourceLabel: `Unit ${unit.unitNumber} · ${lesson.title}`,
      };
    }
  }
  return null;
}

interface ActiveCheckpointModal {
  checkpointId: string;
  label: string;
  question: UnitTextbookQuestion;
}

export function RoadmapView({
  state,
  customCourses = [],
  onStartLesson,
  onNavigateTab,
  onClaimChest,
  onOpenStudyLab,
}: RoadmapViewProps) {
  const course =
    mergeCoursesById(COURSES, customCourses).find((c) => c.id === state.activeCourseId) ??
    getCourseById(state.activeCourseId);
  const subStatus = getSubscriptionStatus(state.isPlus, state.plusExpiresAt);

  const [guideUnit, setGuideUnit] = useState<CurriculumUnit | null>(null);
  const [toolkitOpen, setToolkitOpen] = useState(false);
  const [toolkitTab, setToolkitTab] = useState<'animations' | 'formulas'>('animations');
  const [shakingId, setShakingId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [quipIdx, setQuipIdx] = useState(0);

  // End-of-unit textbook question checkpoint modal state
  const [checkpointModal, setCheckpointModal] = useState<ActiveCheckpointModal | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [checkpointAnswerState, setCheckpointAnswerState] = useState<'idle' | 'wrong' | 'won'>('idle');

  const flatLessons = useMemo(() => {
    const items: {lesson: Lesson; unit: CurriculumUnit; globalIndex: number}[] = [];
    let idx = 0;
    for (const unit of course.units) {
      for (const lesson of unit.lessons) {
        items.push({lesson, unit, globalIndex: idx++});
      }
    }
    return items;
  }, [course]);

  const firstUncompletedIndex = useMemo(() => {
    const found = flatLessons.findIndex(
      (item) => !state.completedLessonIds.includes(item.lesson.id),
    );
    return found === -1 ? flatLessons.length - 1 : found;
  }, [flatLessons, state.completedLessonIds]);

  const activeEntry = flatLessons[firstUncompletedIndex];
  const totalLessonsCount = flatLessons.length;
  const doneLessonsCount = flatLessons.filter((item) =>
    state.completedLessonIds.includes(item.lesson.id),
  ).length;
  const courseAllDone = totalLessonsCount > 0 && doneLessonsCount === totalLessonsCount;

  const dailyGoalXp = state.profile.dailyGoalMin * 4;
  const dailyPct = Math.min(100, Math.round((state.xpToday / dailyGoalXp) * 100));
  const pipHomeMood =
    state.streakFrozen && state.streak > 0
      ? 'frozen'
      : state.streak === 0
        ? 'sad'
        : subStatus.active
          ? 'crown'
          : dailyPct >= 100 || courseAllDone
            ? 'cheering'
            : state.streak >= 3
              ? 'fire'
              : 'idle';

  const showToast = (msg: string, shakeKey?: string) => {
    if (shakeKey) {
      setShakingId(shakeKey);
      window.setTimeout(() => setShakingId(null), 400);
    }
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2400);
  };

  const openCheckpoint = (
    checkpointId: string,
    label: string,
    question: UnitTextbookQuestion,
  ) => {
    setCheckpointModal({checkpointId, label, question});
    setSelectedOption(null);
    setCheckpointAnswerState('idle');
  };

  const handleCheckCheckpointAnswer = () => {
    if (!checkpointModal || selectedOption === null) return;
    if (selectedOption === checkpointModal.question.correctIndex) {
      setCheckpointAnswerState('won');
      onClaimChest(checkpointModal.checkpointId, 35, 20);
      confetti({
        particleCount: 110,
        spread: 80,
        origin: {y: 0.58},
        colors: ['#58CC02', '#FFC800', '#1CB0F6', '#7B5CFF'],
      });
    } else {
      setCheckpointAnswerState('wrong');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-10">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_310px] gap-8 items-start">
        {/* Winding Learning Path Column */}
        <div className="flex flex-col items-center">
          {/* Interactive Live Pip Home Stage */}
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{type: 'spring', stiffness: 260, damping: 22}}
            className="w-full max-w-xl mb-5 rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-gradient-to-br from-[#F0F9FF] via-white to-[#F4FFE9] dark:from-[#162730] dark:via-[#1B2B32] dark:to-[#182B22] p-4 sm:p-5 flex items-center gap-4 shadow-[0_4px_0_#E5E5E5] dark:shadow-[0_4px_0_#0F1A1E]"
          >
            <div className="shrink-0 -my-2">
              <PipMascot
                mood={pipHomeMood}
                size={96}
                interactive
                onTap={() => setQuipIdx((i) => (i + 1) % PIP_QUIPS.length)}
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-extrabold text-[#1899D6] dark:text-[#5FD0FF]">
                  Nimo says
                </span>
                <span className="text-xs font-bold text-[#777777] dark:text-slate-400">
                  · Grade {course.grade} {course.subject}
                </span>
              </div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={quipIdx}
                  initial={{opacity: 0, y: 4}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -4}}
                  transition={{duration: 0.18}}
                  className="font-display font-bold text-sm sm:text-base text-[#3C3C3C] dark:text-white leading-snug mt-0.5"
                >
                  “{PIP_QUIPS[quipIdx]}”
                </motion.p>
              </AnimatePresence>

              <div className="flex items-center gap-2 mt-3 flex-wrap">
                {activeEntry && (
                  <button
                    type="button"
                    onClick={() => onStartLesson(activeEntry.lesson, activeEntry.unit)}
                    className="btn-3d btn-3d-green inline-flex items-center gap-1.5 px-4 h-9 rounded-xl font-display font-bold text-xs cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Jump In</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onNavigateTab('exam')}
                  className="btn-3d btn-3d-purple inline-flex items-center gap-1.5 px-3.5 h-9 rounded-xl font-display font-bold text-xs cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Exam Room</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setToolkitTab('animations');
                    setToolkitOpen(true);
                  }}
                  className="btn-3d btn-3d-blue inline-flex items-center gap-1.5 px-3.5 h-9 rounded-xl font-display font-bold text-xs cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Formulas & Visuals</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* Mobile compact daily goal bar */}
          <div className="w-full max-w-xl lg:hidden mb-4 p-3.5 rounded-2xl bg-[#F7F7F7] dark:bg-[#1B2B32] border-2 border-[#E5E5E5] dark:border-[#2F4651] flex items-center gap-3.5">
            <Flame className="w-6 h-6 text-[#FF9600] fill-[#FF9600] shrink-0 animate-flame" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between text-xs font-bold mb-1">
                <span className="text-[#3C3C3C] dark:text-white">Daily Goal</span>
                <span className="text-[#777777] dark:text-slate-400 tabular-nums">
                  {state.xpToday}/{dailyGoalXp} XP
                </span>
              </div>
              <div className="h-2.5 bg-[#E5E5E5] dark:bg-[#24363F] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#FFC800] rounded-full transition-all duration-300"
                  style={{width: `${dailyPct}%`}}
                />
              </div>
            </div>
          </div>

          {courseAllDone && (
            <div className="w-full max-w-xl mb-5 rounded-3xl border-2 border-[#FFC800] bg-[#FFFBEB] dark:bg-[#2B2412] p-5 flex items-center gap-4">
              <Trophy className="w-10 h-10 text-[#FFC800] shrink-0" />
              <div>
                <h2 className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white">
                  {course.shortTitle} Mastered!
                </h2>
                <p className="text-xs font-semibold text-[#777777] dark:text-slate-300 mt-0.5">
                  You finished all {totalLessonsCount} lessons in this textbook. Switch subjects or test yourself in the Exam Room!
                </p>
              </div>
            </div>
          )}

          {/* Units & Winding S-Curve Nodes + End-of-Unit Textbook Review Checkpoint */}
          <div className="w-full max-w-xl flex flex-col gap-9">
            {course.units.map((unit, uIdx) => {
              const style = UNIT_STYLES[unit.color];
              const unitLessons = flatLessons.filter((item) => item.unit.id === unit.id);
              const unitDoneCount = unitLessons.filter((item) =>
                state.completedLessonIds.includes(item.lesson.id),
              ).length;
              const unitComplete = unitDoneCount === unitLessons.length && unitLessons.length > 0;

              // Each unit ends with a textbook review question checkpoint from the unit itself
              const checkpointId = `${course.id}-${unit.id}-chest`;
              const checkpointPassed = state.openedChestIds.includes(checkpointId);
              const checkpointQuestion = pickUnitTextbookQuestion(unit);
              const checkpointUnlocked = unitComplete;

              return (
                <motion.section
                  key={unit.id}
                  initial={{opacity: 0, y: 18}}
                  animate={{opacity: 1, y: 0}}
                  transition={{delay: uIdx * 0.08, duration: 0.32}}
                  className="w-full"
                >
                  {/* Color-coded Unit Banner */}
                  <div
                    className={`rounded-3xl p-4 sm:p-5 text-white ${style.bannerBg} ${style.bannerShadow} flex items-center justify-between gap-4`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-extrabold opacity-90 tracking-wide tabular-nums flex items-center gap-1.5">
                        <span>
                          Unit {unit.unitNumber} · {unitDoneCount}/{unitLessons.length} completed
                        </span>
                        {unitComplete && <CheckCircle2 className="w-3.5 h-3.5" />}
                      </div>
                      <h2 className="font-display font-bold text-xl sm:text-2xl leading-tight mt-0.5">
                        {unit.title}
                      </h2>
                      <p className="text-xs sm:text-sm font-semibold opacity-95 mt-1 line-clamp-1">
                        {unit.subtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setGuideUnit(unit)}
                      className="btn-3d bg-white/20 hover:bg-white/30 border-2 border-white/40 shadow-[0_3px_0_rgba(0,0,0,0.16)] rounded-2xl px-3.5 h-11 inline-flex items-center gap-1.5 font-bold text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4 shrink-0" />
                      <span>Guide</span>
                    </button>
                  </div>

                  {/* Winding Path Nodes */}
                  <div className="relative pt-10 pb-4 flex flex-col items-center">
                    {/* Subtle decorative side floating accents for depth */}
                    <span
                      className="hidden sm:block absolute left-3 top-16 text-[#FFC800]/45 pointer-events-none select-none"
                      aria-hidden="true"
                    >
                      <Sparkles className="w-5 h-5" />
                    </span>
                    <span
                      className="hidden sm:block absolute right-4 bottom-20 text-[#1CB0F6]/35 pointer-events-none select-none"
                      aria-hidden="true"
                    >
                      <Star className="w-5 h-5 fill-current" />
                    </span>

                    {unitLessons.map((entry, idx) => {
                      const isDone = state.completedLessonIds.includes(entry.lesson.id);
                      const isActive =
                        !isDone && entry.globalIndex === firstUncompletedIndex;
                      const isLocked = !isDone && !isActive;

                      const offsetX = S_OFFSETS[idx % S_OFFSETS.length];
                      const nextOffsetX =
                        idx < unitLessons.length - 1
                          ? S_OFFSETS[(idx + 1) % S_OFFSETS.length]
                          : 0;

                      const pipSide = offsetX >= 0 ? 'left' : 'right';

                      return (
                        <div
                          key={entry.lesson.id}
                          className="relative flex flex-col items-center"
                          style={{marginBottom: 46}}
                        >
                          {/* Curved SVG dashed connector to next node or chest */}
                          <svg
                            className="absolute pointer-events-none z-0"
                            style={{
                              top: 36,
                              left: '50%',
                              transform: 'translateX(-50%)',
                              overflow: 'visible',
                            }}
                            width="220"
                            height="168"
                            viewBox="-110 0 220 168"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d={`M ${offsetX} 0 C ${offsetX} 84, ${nextOffsetX} 84, ${nextOffsetX} 168`}
                              stroke={isDone ? '#FFC800' : '#D9E0E6'}
                              strokeWidth="6"
                              strokeLinecap="round"
                              strokeDasharray={isDone ? undefined : '8 10'}
                            />
                          </svg>

                          {/* Node Container shifted on S-curve */}
                          <div
                            className="relative z-10 flex flex-col items-center"
                            style={{transform: `translateX(${offsetX}px)`}}
                          >
                            {isActive && (
                              <div className="absolute -top-11 left-1/2 animate-float-bounce z-20 pointer-events-none">
                                <div className="relative bg-white dark:bg-[#1B2B32] border-2 border-[#E5E5E5] dark:border-[#2F4651] shadow-[0_3px_0_#E5E5E5] dark:shadow-[0_3px_0_#0F1A1E] rounded-xl px-3.5 py-1.5 font-display font-bold text-xs tracking-wider text-[#58CC02] whitespace-nowrap">
                                  START
                                  <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-white dark:bg-[#1B2B32] border-r-2 border-b-2 border-[#E5E5E5] dark:border-[#2F4651] rotate-45" />
                                </div>
                              </div>
                            )}

                            {/* Mini animated Pip peeking beside active node */}
                            {isActive && (
                              <motion.div
                                initial={{scale: 0.7, opacity: 0}}
                                animate={{scale: 1, opacity: 1}}
                                transition={{type: 'spring', stiffness: 220, damping: 16}}
                                className={`hidden sm:block absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                                  pipSide === 'left' ? '-left-24' : '-right-24'
                                }`}
                              >
                                <PipMascot mood="mini" size={82} interactive={false} />
                              </motion.div>
                            )}

                            {isActive && (
                              <span
                                className={`absolute inset-0 -m-2.5 rounded-full border-4 ${style.ring} animate-ring-pulse pointer-events-none`}
                                aria-hidden="true"
                              />
                            )}

                            <motion.button
                              type="button"
                              whileHover={!isLocked ? {scale: 1.07} : undefined}
                              whileTap={!isLocked ? {scale: 0.94} : undefined}
                              onClick={() => {
                                if (isLocked) {
                                  showToast(
                                    'Complete the previous node to unlock this lesson!',
                                    entry.lesson.id,
                                  );
                                } else {
                                  onStartLesson(entry.lesson, entry.unit);
                                }
                              }}
                              aria-label={`${entry.lesson.title} (${
                                isDone ? 'completed' : isActive ? 'start lesson' : 'locked'
                              })`}
                              className={`relative w-[72px] h-[72px] rounded-full flex items-center justify-center cursor-pointer ${
                                shakingId === entry.lesson.id ? 'animate-shake' : ''
                              } ${
                                isDone
                                  ? 'bg-[#FFC800] text-white shadow-[0_6px_0_#D9A000]'
                                  : isActive
                                    ? `${style.nodeBg} text-white ${style.nodeShadow}`
                                    : 'bg-[#E5E5E5] dark:bg-[#2A3F49] text-[#AFAFAF] dark:text-[#5B7785] shadow-[0_6px_0_#CECECE] dark:shadow-[0_6px_0_#19282F]'
                              }`}
                            >
                              {!isLocked && (
                                <span className="absolute top-1.5 left-4 right-4 h-2.5 bg-white/30 rounded-full pointer-events-none" />
                              )}
                              {isDone ? (
                                <Check className="w-8 h-8 stroke-[3.5]" />
                              ) : isLocked ? (
                                <Lock className="w-7 h-7" />
                              ) : entry.lesson.kind === 'boss' ? (
                                <Crown className="w-8 h-8 fill-white/25" />
                              ) : (
                                <Star className="w-8 h-8 fill-white" />
                              )}
                            </motion.button>

                            <div className="mt-2.5 text-center max-w-[152px] bg-white/95 dark:bg-[#131F24]/95 px-2 py-0.5 rounded-lg">
                              <div
                                className={`font-display font-bold text-sm leading-tight ${
                                  isLocked ? 'text-[#AFAFAF] dark:text-slate-500' : 'text-[#3C3C3C] dark:text-white'
                                }`}
                              >
                                {entry.lesson.title}
                              </div>
                              <div className="text-[11px] font-bold text-[#999999] dark:text-slate-400 mt-0.5 tabular-nums">
                                +{entry.lesson.xp} XP · {entry.lesson.durationMin}m
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    {/* ---- END-OF-UNIT TEXTBOOK QUESTION CHECKPOINT ---- */}
                    {checkpointQuestion && (
                      <div className="relative z-10 flex flex-col items-center mt-2">
                        {checkpointUnlocked && !checkpointPassed && (
                          <div className="mb-2 px-2.5 py-0.5 rounded-lg bg-[#E6F7FF] dark:bg-[#152E3A] border border-[#1CB0F6] text-[10px] font-extrabold text-[#1899D6] dark:text-[#5FD0FF] tracking-wide">
                            UNIT {unit.unitNumber} TEXTBOOK CHECK
                          </div>
                        )}
                        <motion.button
                          type="button"
                          whileHover={checkpointUnlocked && !checkpointPassed ? {scale: 1.09} : undefined}
                          whileTap={checkpointUnlocked && !checkpointPassed ? {scale: 0.94} : undefined}
                          onClick={() => {
                            if (checkpointPassed) {
                              openCheckpoint(
                                checkpointId,
                                `Unit ${unit.unitNumber} Textbook Question`,
                                checkpointQuestion,
                              );
                            } else if (!checkpointUnlocked) {
                              showToast(
                                `Finish all lessons in Unit ${unit.unitNumber} to unlock the textbook review question!`,
                                checkpointId,
                              );
                            } else {
                              openCheckpoint(
                                checkpointId,
                                `Unit ${unit.unitNumber} Textbook Question`,
                                checkpointQuestion,
                              );
                            }
                          }}
                          aria-label={`Unit ${unit.unitNumber} textbook review question`}
                          className={`relative w-[76px] h-[72px] rounded-2xl flex items-center justify-center border-2 cursor-pointer transition-all ${
                            shakingId === checkpointId ? 'animate-shake' : ''
                          } ${
                            checkpointPassed
                              ? 'bg-[#58CC02] border-[#46A302] shadow-[0_6px_0_#3A8A00] text-white'
                              : checkpointUnlocked
                                ? `${style.nodeBg} border-white/40 ${style.nodeShadow} text-white`
                                : 'bg-[#ECECEC] dark:bg-[#24363F] border-[#D4D4D4] dark:border-[#2F4651] text-[#9E9E9E] shadow-[0_5px_0_#CECECE] dark:shadow-[0_5px_0_#152228]'
                          }`}
                        >
                          {checkpointPassed ? (
                            <Check className="w-8 h-8 stroke-[3.5]" />
                          ) : checkpointUnlocked ? (
                            <ClipboardCheck className="w-9 h-9" />
                          ) : (
                            <Lock className="w-7 h-7" />
                          )}
                        </motion.button>
                        <div className="mt-2 text-center">
                          <div className="font-display font-bold text-xs text-[#3C3C3C] dark:text-slate-200">
                            {checkpointPassed
                              ? `Unit ${unit.unitNumber} Verified`
                              : `Unit ${unit.unitNumber} Textbook Check`}
                          </div>
                          <div className="text-[11px] font-bold text-[#777777] dark:text-slate-400">
                            {checkpointPassed
                              ? 'Tap to review again'
                              : 'End-of-unit textbook question'}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.section>
              );
            })}
          </div>
        </div>

        {/* Desktop Right Side Rail */}
        <aside className="hidden lg:flex flex-col gap-5 sticky top-24">
          <div className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-5">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-2xl bg-[#FFF4D6] dark:bg-[#3A2E10] flex items-center justify-center shrink-0">
                <Flame className="w-8 h-8 text-[#FF9600] fill-[#FF9600] animate-flame" />
              </div>
              <div>
                <div className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white tabular-nums leading-none">
                  {state.streak}-day streak
                </div>
                <p className="text-xs font-bold text-[#777777] dark:text-slate-400 mt-1">
                  {state.streakFreezes} streak {state.streakFreezes === 1 ? 'freeze' : 'freezes'} ready
                </p>
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                <span className="text-[#777777] dark:text-slate-400">Today’s XP</span>
                <span className="text-[#3C3C3C] dark:text-white tabular-nums">
                  {state.xpToday} / {dailyGoalXp}
                </span>
              </div>
              <div className="h-3.5 bg-[#E5E5E5] dark:bg-[#24363F] rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-[#FFC800] rounded-full"
                  initial={false}
                  animate={{width: `${dailyPct}%`}}
                  transition={{type: 'spring', stiffness: 240, damping: 24}}
                />
              </div>
            </div>
          </div>

          <div className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white">
                Daily Quests
              </h3>
              <button
                type="button"
                onClick={() => onNavigateTab('quests')}
                className="text-xs font-extrabold text-[#1899D6] dark:text-[#38BDF8] hover:underline cursor-pointer"
              >
                View all
              </button>
            </div>
            <div className="flex flex-col gap-3.5">
              {DAILY_QUESTS.slice(0, 2).map((q) => {
                const value = state[q.metric];
                const pct = Math.min(100, Math.round((value / q.target) * 100));
                return (
                  <div key={q.id}>
                    <div className="flex items-center justify-between text-xs font-bold mb-1">
                      <span className="text-[#3C3C3C] dark:text-slate-100 flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-[#FFC800] fill-[#FFC800]" />
                        {q.title}
                      </span>
                      <span className="text-[#777777] dark:text-slate-400 tabular-nums">
                        {Math.min(value, q.target)}/{q.target}
                      </span>
                    </div>
                    <div className="h-2.5 bg-[#E5E5E5] dark:bg-[#24363F] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#58CC02] rounded-full transition-all duration-300"
                        style={{width: `${pct}%`}}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border-2 border-[#D4C8FF] dark:border-[#7B5CFF]/50 bg-[#EFEAFF] dark:bg-[#241E3E] p-5">
            <div className="flex items-center gap-3">
              <PipMascot mood="crown" size={64} className="shrink-0" />
              <div>
                <h3 className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white">
                  {subStatus.active ? 'Exam Room Ready' : 'Unlock Exam Room'}
                </h3>
                <p className="text-xs font-semibold text-[#5E3FE0] dark:text-[#C5B7FF] leading-snug mt-0.5">
                  {subStatus.active
                    ? 'Past exams & unlimited hearts are live.'
                    : 'Get Nimo Plus for timed past exams & more.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab(subStatus.active ? 'exam' : 'plus')}
              className="btn-3d btn-3d-purple w-full h-11 rounded-2xl font-display font-bold text-sm mt-4 cursor-pointer"
            >
              {subStatus.active ? 'Enter Exam Room' : 'Upgrade with Telebirr / CBE'}
            </button>
          </div>
        </aside>
      </div>

      {/* Floating Compact Study Lab Button */}
      {onOpenStudyLab && (
        <motion.button
          type="button"
          onClick={onOpenStudyLab}
          initial={{scale: 0.75, opacity: 0}}
          animate={{scale: 1, opacity: 1}}
          whileHover={{scale: 1.08}}
          whileTap={{scale: 0.94}}
          transition={{type: 'spring', stiffness: 320, damping: 20}}
          aria-label="Open Study Lab"
          title="Study Lab"
          className="fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-30 group h-13 w-13 sm:hover:w-auto sm:hover:px-4 rounded-full bg-[#7B5CFF] hover:bg-[#6A48F5] border-2 border-[#5E3FE0] shadow-[0_5px_0_#4E31C8,0_10px_24px_rgba(123,92,255,0.42)] text-white flex items-center justify-center gap-2 cursor-pointer transition-all"
        >
          <Sparkles className="w-6 h-6 shrink-0" />
          <span className="hidden sm:group-hover:inline font-display font-bold text-sm whitespace-nowrap pr-0.5">
            Study Lab
          </span>
        </motion.button>
      )}

      {/* Floating Toast */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: 20}}
            className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#3C3C3C] dark:bg-[#0F172A] text-white px-5 py-3 rounded-2xl shadow-lg font-bold text-sm flex items-center gap-2.5 max-w-[92vw]"
          >
            <Trophy className="w-4 h-4 text-[#FFC800] shrink-0" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* End-of-Unit Textbook Question Checkpoint Modal */}
      <AnimatePresence>
        {checkpointModal && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setCheckpointModal(null)}
          >
            <motion.div
              initial={{scale: 0.88, opacity: 0, y: 24}}
              animate={{scale: 1, opacity: 1, y: 0}}
              exit={{scale: 0.9, opacity: 0, y: 24}}
              transition={{type: 'spring', stiffness: 300, damping: 24}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white dark:bg-[#1B2B32] rounded-3xl p-6 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="inline-flex items-center gap-2 font-display font-bold text-lg text-[#1899D6] dark:text-[#5FD0FF]">
                  <ClipboardCheck className="w-5 h-5" />
                  <span>{checkpointModal.label}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setCheckpointModal(null)}
                  className="w-9 h-9 rounded-xl hover:bg-[#F7F7F7] dark:hover:bg-[#24363F] flex items-center justify-center text-[#777777] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {checkpointAnswerState !== 'won' ? (
                <div>
                  <p className="text-xs font-bold text-[#777777] dark:text-slate-400 mb-3">
                    {checkpointModal.question.sourceLabel}
                  </p>
                  <h3 className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white leading-snug mb-4">
                    {checkpointModal.question.prompt}
                  </h3>
                  <div className="flex flex-col gap-2.5">
                    {checkpointModal.question.options.map((opt, idx) => {
                      const picked = selectedOption === idx;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setSelectedOption(idx);
                            if (checkpointAnswerState === 'wrong') setCheckpointAnswerState('idle');
                          }}
                          className={`btn-3d p-3.5 rounded-2xl border-2 text-left text-sm font-bold cursor-pointer ${
                            picked
                              ? 'border-[#1CB0F6] bg-[#E6F7FF] dark:bg-[#152E3A] text-[#3C3C3C] dark:text-white shadow-[0_3px_0_#1899D6]'
                              : 'border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#131F24] text-[#3C3C3C] dark:text-slate-100'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {checkpointAnswerState === 'wrong' && (
                    <div className="mt-3 p-3 rounded-xl bg-[#FFDFE0] dark:bg-[#3A191B] text-xs font-bold text-[#D93636] dark:text-[#FF8A8A] flex items-center gap-2">
                      <XCircle className="w-4 h-4 shrink-0" />
                      <span>Not quite — check the textbook rule and try again.</span>
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={selectedOption === null}
                    onClick={handleCheckCheckpointAnswer}
                    className="btn-3d btn-3d-blue w-full h-12 rounded-2xl font-display font-bold text-sm mt-5 cursor-pointer"
                  >
                    Check Answer
                  </button>
                </div>
              ) : (
                <div className="text-center py-2">
                  <motion.div
                    initial={{scale: 0.5, opacity: 0}}
                    animate={{scale: 1, opacity: 1}}
                    transition={{type: 'spring', stiffness: 240, damping: 16}}
                    className="flex justify-center my-3"
                  >
                    <PipMascot mood="cheering" size={136} />
                  </motion.div>

                  <h3 className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white mt-1">
                    Textbook Check Complete!
                  </h3>
                  <p className="text-xs font-semibold text-[#555555] dark:text-slate-300 mt-2 leading-relaxed">
                    {checkpointModal.question.explanation}
                  </p>
                  <div className="inline-flex items-center gap-3 mt-4 px-4 py-2 rounded-2xl bg-[#E8F9DD] dark:bg-[#1A2E1A] border-2 border-[#58CC02]">
                    <span className="font-display font-bold text-base text-[#46A302] dark:text-[#89E219]">
                      +35 XP
                    </span>
                    <span className="text-[#AFAFAF]">·</span>
                    <span className="font-display font-bold text-base text-[#1899D6] dark:text-[#5FD0FF]">
                      +20 Gems
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCheckpointModal(null)}
                    className="btn-3d btn-3d-green w-full h-12 rounded-2xl font-display font-bold text-sm mt-5 cursor-pointer"
                  >
                    Continue Roadmap
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Unit Guidebook Modal */}
      <AnimatePresence>
        {guideUnit && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setGuideUnit(null)}
          >
            <motion.div
              initial={{y: 40, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: 40, opacity: 0}}
              transition={{type: 'spring', stiffness: 320, damping: 28}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-white dark:bg-[#1B2B32] rounded-t-3xl sm:rounded-3xl p-6 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <div className="text-xs font-extrabold text-[#777777] dark:text-slate-400">
                    Grade {course.grade} {course.subject} · Unit {guideUnit.unitNumber}
                  </div>
                  <h2 className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white mt-0.5">
                    {guideUnit.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setGuideUnit(null)}
                  className="w-10 h-10 rounded-xl hover:bg-[#F7F7F7] dark:hover:bg-[#24363F] flex items-center justify-center text-[#777777] dark:text-slate-300 cursor-pointer"
                  aria-label="Close guide"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-2xl bg-[#F7F7F7] dark:bg-[#131F24] border-2 border-[#E5E5E5] dark:border-[#2F4651] mb-5">
                <PipMascot mood="idle" size={62} className="shrink-0" />
                <p className="text-sm font-semibold text-[#3C3C3C] dark:text-slate-200 leading-relaxed">
                  {guideUnit.guideSummary}
                </p>
              </div>

              <h3 className="font-display font-bold text-base text-[#3C3C3C] dark:text-white mb-3">
                Key Notes & Formulas
              </h3>
              <div className="divide-y divide-[#E5E5E5] dark:divide-[#2F4651] border-y border-[#E5E5E5] dark:border-[#2F4651]">
                {guideUnit.guideNotes.map((note) => (
                  <div
                    key={note.term}
                    className="py-3 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
                  >
                    <span className="font-bold text-sm text-[#1899D6] dark:text-[#38BDF8] sm:w-40 shrink-0">
                      {note.term}
                    </span>
                    <span className="text-sm font-semibold text-[#3C3C3C] dark:text-slate-200 font-mono">
                      {note.detail}
                    </span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setGuideUnit(null)}
                className="btn-3d btn-3d-green w-full h-12 rounded-2xl font-display font-bold text-sm mt-6 cursor-pointer"
              >
                Got it
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Formulas & Concept Animations Modal (moved here from Exam Room) */}
      <AnimatePresence>
        {toolkitOpen && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setToolkitOpen(false)}
          >
            <motion.div
              initial={{y: 44, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: 44, opacity: 0}}
              transition={{type: 'spring', stiffness: 320, damping: 28}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-white dark:bg-[#1B2B32] rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 max-h-[88vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h2 className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white">
                    Formulas & Animated Visuals
                  </h2>
                  <p className="text-xs font-semibold text-[#777777] dark:text-slate-400">
                    Study key equations and interactive animations right alongside your roadmap.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setToolkitOpen(false)}
                  className="w-10 h-10 rounded-xl hover:bg-[#F7F7F7] dark:hover:bg-[#24363F] flex items-center justify-center text-[#777777] dark:text-slate-300 cursor-pointer shrink-0"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-1 p-1 bg-[#F7F7F7] dark:bg-[#131F24] rounded-2xl mb-5 max-w-sm">
                <button
                  type="button"
                  onClick={() => setToolkitTab('animations')}
                  className={`h-10 rounded-xl font-display font-bold text-xs sm:text-sm cursor-pointer transition-colors ${
                    toolkitTab === 'animations'
                      ? 'bg-white dark:bg-[#24363F] text-[#1899D6] dark:text-[#5FD0FF] shadow-sm'
                      : 'text-[#777777] dark:text-slate-400'
                  }`}
                >
                  Animations ({TOPIC_ANIMATIONS.length})
                </button>
                <button
                  type="button"
                  onClick={() => setToolkitTab('formulas')}
                  className={`h-10 rounded-xl font-display font-bold text-xs sm:text-sm cursor-pointer transition-colors ${
                    toolkitTab === 'formulas'
                      ? 'bg-white dark:bg-[#24363F] text-[#5E3FE0] dark:text-[#C5B7FF] shadow-sm'
                      : 'text-[#777777] dark:text-slate-400'
                  }`}
                >
                  Formula Sheets
                </button>
              </div>

              {toolkitTab === 'animations' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {TOPIC_ANIMATIONS.map((anim) => (
                    <TopicAnimationCard key={anim.id} animation={anim} />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {FORMULA_SHEETS.map((sheet) => (
                    <div
                      key={sheet.subject}
                      className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#FAFAFA] dark:bg-[#131F24] p-5"
                    >
                      <h3 className={`font-display font-bold text-lg mb-3 ${sheet.accent}`}>
                        {sheet.subject}
                      </h3>
                      <div className="divide-y divide-[#E5E5E5] dark:divide-[#24363F]">
                        {sheet.items.map((row) => (
                          <div key={row.label} className="py-2.5">
                            <div className="text-[11px] font-bold text-[#777777] dark:text-slate-400">
                              {row.label}
                            </div>
                            <div className="font-mono font-semibold text-sm text-[#3C3C3C] dark:text-white mt-0.5">
                              {row.expr}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
