import {useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Clock,
  Flame,
  Loader2,
  Moon,
  Sparkles,
  Sun,
  Target,
  Zap,
} from 'lucide-react';
import {COURSES} from '../data/curriculum';
import {isUsernameAvailable} from '../lib/socialSync';
import {GradeLevel, StudyPace, ThemeMode} from '../types';
import {sanitizeUsername} from '../utils/storage';
import {AvatarBadge} from './AvatarBadge';
import {PipMascot} from './PipMascot';

interface AuthOnboardingProps {
  initialCourseId: string;
  initialGoal: 5 | 10 | 15;
  initialPace: StudyPace;
  initialAvatarId: string;
  initialUsername: string;
  theme: ThemeMode;
  onToggleTheme: () => void;
  authBusy: boolean;
  authError: string;
  onGoogleAuth: (onboarding: {
    name: string;
    username: string;
    avatarId: string;
    courseId: string;
    dailyGoalMin: 5 | 10 | 15;
    pace: StudyPace;
    school: string;
  }) => Promise<void>;
}

type Stage =
  | 'welcome'
  | 'onboard-subject'
  | 'onboard-goal'
  | 'onboard-pace'
  | 'onboard-avatar'
  | 'signup'
  | 'login';

const PACE_OPTIONS: {id: StudyPace; title: string; subtitle: string; icon: typeof Zap}[] = [
  {
    id: 'visual',
    title: 'Visual & Bite-Sized',
    subtitle: 'Short cards, analogies, and quick recall checks.',
    icon: Sparkles,
  },
  {
    id: 'exam',
    title: 'Exam Sprint (ESSLCE)',
    subtitle: 'Extra formula drills and rapid-fire multiple choice.',
    icon: Zap,
  },
  {
    id: 'mastery',
    title: 'Deep Concept Mastery',
    subtitle: 'Step-by-step explanations and mistake review loops.',
    icon: Target,
  },
];

export function AuthOnboarding({
  initialCourseId,
  initialGoal,
  initialPace,
  initialAvatarId,
  initialUsername,
  theme,
  onToggleTheme,
  authBusy,
  authError,
  onGoogleAuth,
}: AuthOnboardingProps) {
  const [stage, setStage] = useState<Stage>('welcome');
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel | 'all'>('all');
  const [courseId, setCourseId] = useState<string>(initialCourseId);
  const [dailyGoalMin, setDailyGoalMin] = useState<5 | 10 | 15>(initialGoal);
  const [pace, setPace] = useState<StudyPace>(initialPace);
  const [avatarId, setAvatarId] = useState<string>(initialAvatarId);
  const [username, setUsername] = useState<string>(initialUsername);
  const [name, setName] = useState('');
  const [localError, setLocalError] = useState('');

  const availableGrades = Array.from(new Set(COURSES.map((c) => c.grade))).sort(
    (a, b) => a - b,
  );
  const filteredCourses =
    selectedGrade === 'all' ? COURSES : COURSES.filter((c) => c.grade === selectedGrade);
  const selectedCourse = COURSES.find((c) => c.id === courseId) ?? COURSES[0];

  const onboardingStep =
    stage === 'onboard-subject'
      ? 1
      : stage === 'onboard-goal'
        ? 2
        : stage === 'onboard-pace'
          ? 3
          : stage === 'onboard-avatar'
            ? 4
            : 0;
  const onboardingProgress = onboardingStep * 25;

  const triggerGoogleSignIn = async () => {
    setLocalError('');
    const cleanUser = sanitizeUsername(username || name || 'student_et');
    await onGoogleAuth({
      name: name.trim() || 'Student',
      username: cleanUser,
      avatarId,
      courseId,
      dailyGoalMin,
      pace,
      school: `Ethiopia · Grade ${selectedCourse.grade}`,
    });
  };

  const displayError = localError || authError;

  return (
    <div className="min-h-screen bg-white dark:bg-[#131F24] text-[#3C3C3C] dark:text-slate-100 flex flex-col transition-colors">
      {/* Compact Top Header */}
      <header className="w-full max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
        {stage === 'welcome' ? (
          <div className="flex items-center gap-2 shrink-0">
            <img
              src="/icons/nimo-happy.png"
              alt="Nimo"
              className="h-9 w-9 rounded-xl shadow-[0_3px_0_#3C9900] object-cover"
            />
            <span className="font-display font-bold text-2xl tracking-tight text-[#58CC02] whitespace-nowrap">
              Nimo
            </span>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => {
              setLocalError('');
              if (stage === 'onboard-subject' || stage === 'login') setStage('welcome');
              else if (stage === 'onboard-goal') setStage('onboard-subject');
              else if (stage === 'onboard-pace') setStage('onboard-goal');
              else if (stage === 'onboard-avatar') setStage('onboard-pace');
              else if (stage === 'signup') setStage('onboard-avatar');
            }}
            className="inline-flex items-center gap-2 text-[#777777] dark:text-slate-300 hover:text-[#3C3C3C] dark:hover:text-white font-bold text-sm min-h-[44px] px-2 cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>
        )}

        {onboardingProgress > 0 && (
          <div className="flex-1 max-w-md h-3.5 bg-[#E5E5E5] dark:bg-[#24363F] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#58CC02] rounded-full relative"
              initial={false}
              animate={{width: `${onboardingProgress}%`}}
              transition={{type: 'spring', stiffness: 260, damping: 24}}
            >
              <div className="absolute top-1 left-2 right-2 h-1 bg-white/35 rounded-full" />
            </motion.div>
          </div>
        )}

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            className="w-10 h-10 rounded-xl hover:bg-[#F7F7F7] dark:hover:bg-[#1B2B32] flex items-center justify-center text-[#777777] dark:text-slate-300 cursor-pointer"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="w-5 h-5 text-[#FFC800]" /> : <Moon className="w-5 h-5" />}
          </button>
          {stage === 'welcome' ? (
            <button
              type="button"
              onClick={() => setStage('login')}
              className="text-sm font-bold text-[#1899D6] hover:text-[#1CB0F6] whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] px-2"
            >
              Log in
            </button>
          ) : (
            <span className="text-xs font-bold text-[#777777] dark:text-slate-400 whitespace-nowrap shrink-0 tabular-nums">
              {onboardingStep > 0 ? `${onboardingStep} / 4` : 'Account'}
            </span>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-5 py-6 md:py-10">
        <AnimatePresence mode="wait">
          {stage === 'welcome' && (
            <motion.div
              key="welcome"
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -14}}
              transition={{duration: 0.28, ease: [0.16, 1, 0.3, 1]}}
              className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center"
            >
              <div className="flex flex-col items-center justify-center">
                <div className="relative flex flex-col items-center">
                  <motion.div
                    initial={{scale: 0.9, opacity: 0}}
                    animate={{scale: 1, opacity: 1}}
                    transition={{delay: 0.08, type: 'spring', stiffness: 220, damping: 18}}
                    className="mb-3 px-4 py-2 bg-[#F7F7F7] dark:bg-[#1B2B32] border-2 border-[#E5E5E5] dark:border-[#2F4651] rounded-2xl text-sm font-bold text-[#3C3C3C] dark:text-slate-100 relative"
                  >
                    Ready to crush today’s unit?
                    <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-[#F7F7F7] dark:bg-[#1B2B32] border-r-2 border-b-2 border-[#E5E5E5] dark:border-[#2F4651] rotate-45" />
                  </motion.div>
                  <PipMascot mood="idle" size={230} className="sm:scale-110" />
                </div>
                <div className="mt-6 flex items-center gap-3 text-sm font-bold text-[#777777] dark:text-slate-400">
                  <span>Grade 9–12</span>
                  <span aria-hidden="true">·</span>
                  <span>New Curriculum</span>
                  <span aria-hidden="true">·</span>
                  <span>Cloud Save</span>
                </div>
              </div>

              <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#3C3C3C] dark:text-white leading-[1.12] tracking-tight max-w-md">
                  Make studying your daily game.
                </h1>
                <p className="mt-4 text-base sm:text-lg text-[#777777] dark:text-slate-300 font-semibold max-w-md leading-relaxed">
                  Master Ethiopian Grade 9–12 Physics, Math, Chemistry, Biology, and Economics in fun 3-minute quests with Nimo.
                </p>

                <div className="mt-8 w-full max-w-sm flex flex-col gap-3.5">
                  <button
                    type="button"
                    onClick={() => setStage('onboard-subject')}
                    className="btn-3d btn-3d-green w-full h-14 rounded-2xl font-display font-bold text-lg tracking-wide cursor-pointer"
                  >
                    Get Started
                  </button>
                  <button
                    type="button"
                    onClick={() => setStage('login')}
                    className="btn-3d btn-3d-white w-full h-14 rounded-2xl font-display font-bold text-base text-[#1899D6] dark:text-[#38BDF8] cursor-pointer"
                  >
                    I Already Have an Account
                  </button>
                </div>

                <div className="mt-7 flex items-center gap-6 text-xs font-bold text-[#777777] dark:text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <Flame className="w-4 h-4 text-[#FF9600]" />
                    <span>Daily Streaks</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-[#1CB0F6]" />
                    <span>MoE Units</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {stage === 'onboard-subject' && (
            <motion.div
              key="onboard-subject"
              initial={{opacity: 0, x: 24}}
              animate={{opacity: 1, x: 0}}
              exit={{opacity: 0, x: -24}}
              transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
              className="w-full max-w-2xl"
            >
              <div className="flex items-center gap-4 mb-6">
                <PipMascot mood="idle" size={76} className="shrink-0" />
                <div className="bg-[#F7F7F7] dark:bg-[#1B2B32] border-2 border-[#E5E5E5] dark:border-[#2F4651] rounded-2xl px-4 py-3">
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-[#3C3C3C] dark:text-white">
                    What textbook should we start with?
                  </h2>
                  <p className="text-sm text-[#777777] dark:text-slate-400 font-semibold mt-0.5">
                    You can switch subjects anytime from the top bar.
                  </p>
                </div>
              </div>

              {availableGrades.length > 1 && (
                <div className="flex items-center gap-1.5 p-1 bg-[#F7F7F7] dark:bg-[#1B2B32] rounded-xl mb-5 overflow-x-auto">
                  {(['all', ...availableGrades] as const).map((grade) => {
                    const active = selectedGrade === grade;
                    return (
                      <button
                        key={String(grade)}
                        type="button"
                        onClick={() => setSelectedGrade(grade)}
                        className={`px-3.5 py-2 rounded-lg text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[40px] ${
                          active
                            ? 'bg-white dark:bg-[#24363F] text-[#1899D6] dark:text-[#38BDF8] shadow-sm'
                            : 'text-[#777777] dark:text-slate-400 hover:text-[#3C3C3C] dark:hover:text-white'
                        }`}
                      >
                        {grade === 'all' ? 'All Grades' : `Grade ${grade}`}
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {filteredCourses.map((c) => {
                  const selected = c.id === courseId;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCourseId(c.id)}
                      className={`btn-3d text-left p-4 rounded-2xl border-2 cursor-pointer flex items-start justify-between gap-3 ${
                        selected
                          ? 'bg-[#DDF4FF] dark:bg-[#1CB0F6]/20 border-[#1CB0F6] shadow-[0_4px_0_#1899D6]'
                          : 'bg-white dark:bg-[#1B2B32] border-[#E5E5E5] dark:border-[#2F4651] shadow-[0_4px_0_#E5E5E5] dark:shadow-[0_4px_0_#0F1A1E]'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-bold text-[#777777] dark:text-slate-400">
                          Grade {c.grade} · {c.code}
                        </div>
                        <div className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white mt-0.5">
                          {c.subject}
                        </div>
                        <div className="text-xs text-[#777777] dark:text-slate-400 font-semibold mt-1">
                          {c.units.length} {c.units.length === 1 ? 'unit' : 'units'} ready to play
                        </div>
                      </div>
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-1 ${
                          selected ? 'bg-[#1CB0F6] text-white' : 'border-2 border-[#E5E5E5] dark:border-[#3D5764]'
                        }`}
                      >
                        {selected && <Check className="w-4 h-4 stroke-[3]" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStage('onboard-goal')}
                  className="btn-3d btn-3d-green px-10 h-13 rounded-2xl font-display font-bold text-base cursor-pointer w-full sm:w-auto"
                >
                  Continue
                </button>
              </div>
            </motion.div>
          )}

          {stage === 'onboard-goal' && (
            <motion.div
              key="onboard-goal"
              initial={{opacity: 0, x: 24}}
              animate={{opacity: 1, x: 0}}
              exit={{opacity: 0, x: -24}}
              transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
              className="w-full max-w-xl"
            >
              <div className="flex items-center gap-4 mb-6">
                <PipMascot mood="cheering" size={76} className="shrink-0" />
                <div className="bg-[#F7F7F7] dark:bg-[#1B2B32] border-2 border-[#E5E5E5] dark:border-[#2F4651] rounded-2xl px-4 py-3">
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-[#3C3C3C] dark:text-white">
                    Pick your daily study goal
                  </h2>
                  <p className="text-sm text-[#777777] dark:text-slate-400 font-semibold mt-0.5">
                    Short daily wins build unstoppable streaks.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {[
                  {mins: 5 as const, label: 'Casual', detail: '1 quick lesson a day · ~20 XP'},
                  {mins: 10 as const, label: 'Regular', detail: 'Recommended · 2 lessons a day · ~45 XP'},
                  {mins: 15 as const, label: 'Serious', detail: 'Exam-ready habit · 3 lessons a day · ~70 XP'},
                ].map((opt) => {
                  const selected = dailyGoalMin === opt.mins;
                  return (
                    <button
                      key={opt.mins}
                      type="button"
                      onClick={() => setDailyGoalMin(opt.mins)}
                      className={`btn-3d w-full p-4 rounded-2xl border-2 flex items-center justify-between gap-4 cursor-pointer text-left ${
                        selected
                          ? 'bg-[#D7FFB8] dark:bg-[#58CC02]/20 border-[#58CC02] shadow-[0_4px_0_#46A302]'
                          : 'bg-white dark:bg-[#1B2B32] border-[#E5E5E5] dark:border-[#2F4651] shadow-[0_4px_0_#E5E5E5] dark:shadow-[0_4px_0_#0F1A1E]'
                      }`}
                    >
                      <div className="flex items-center gap-3.5">
                        <span
                          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                            selected ? 'bg-[#58CC02] text-white' : 'bg-[#F7F7F7] dark:bg-[#24363F] text-[#FF9600]'
                          }`}
                        >
                          <Clock className="w-5 h-5" />
                        </span>
                        <div>
                          <div className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white">
                            {opt.label}
                          </div>
                          <div className="text-xs font-semibold text-[#777777] dark:text-slate-400">
                            {opt.detail}
                          </div>
                        </div>
                      </div>
                      <span className="font-display font-bold text-base text-[#3C3C3C] dark:text-white tabular-nums whitespace-nowrap shrink-0">
                        {opt.mins} min / day
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStage('onboard-pace')}
                  className="btn-3d btn-3d-green px-10 h-13 rounded-2xl font-display font-bold text-base cursor-pointer w-full sm:w-auto"
                >
                  Continue
                </button>
              </div>
            </motion.div>
          )}

          {stage === 'onboard-pace' && (
            <motion.div
              key="onboard-pace"
              initial={{opacity: 0, x: 24}}
              animate={{opacity: 1, x: 0}}
              exit={{opacity: 0, x: -24}}
              transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
              className="w-full max-w-xl"
            >
              <div className="flex items-center gap-4 mb-6">
                <PipMascot mood="idle" size={76} className="shrink-0" />
                <div className="bg-[#F7F7F7] dark:bg-[#1B2B32] border-2 border-[#E5E5E5] dark:border-[#2F4651] rounded-2xl px-4 py-3">
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-[#3C3C3C] dark:text-white">
                    How do you learn best?
                  </h2>
                  <p className="text-sm text-[#777777] dark:text-slate-400 font-semibold mt-0.5">
                    Nimo tunes your review cards to match your pace.
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {PACE_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const selected = pace === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPace(opt.id)}
                      className={`btn-3d w-full p-4 rounded-2xl border-2 flex items-center gap-4 cursor-pointer text-left ${
                        selected
                          ? 'bg-[#DDF4FF] dark:bg-[#1CB0F6]/20 border-[#1CB0F6] shadow-[0_4px_0_#1899D6]'
                          : 'bg-white dark:bg-[#1B2B32] border-[#E5E5E5] dark:border-[#2F4651] shadow-[0_4px_0_#E5E5E5] dark:shadow-[0_4px_0_#0F1A1E]'
                      }`}
                    >
                      <span
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                          selected ? 'bg-[#1CB0F6] text-white' : 'bg-[#F7F7F7] dark:bg-[#24363F] text-[#777777] dark:text-slate-300'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <div className="flex-1">
                        <div className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white">
                          {opt.title}
                        </div>
                        <div className="text-xs font-semibold text-[#777777] dark:text-slate-400 mt-0.5">
                          {opt.subtitle}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStage('onboard-avatar')}
                  className="btn-3d btn-3d-green px-10 h-13 rounded-2xl font-display font-bold text-base cursor-pointer w-full sm:w-auto"
                >
                  Continue
                </button>
              </div>
            </motion.div>
          )}

          {stage === 'onboard-avatar' && (
            <motion.div
              key="onboard-avatar"
              initial={{opacity: 0, x: 24}}
              animate={{opacity: 1, x: 0}}
              exit={{opacity: 0, x: -24}}
              transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
              className="w-full max-w-md"
            >
              <div className="flex items-center gap-4 mb-6">
                <AvatarBadge name={name || username || 'Student'} size={74} className="ring-3 ring-[#1CB0F6]" />
                <div>
                  <h2 className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white">
                    Create your student handle
                  </h2>
                  <p className="text-sm font-semibold text-[#777777] dark:text-slate-400">
                    Your initials show until you upload your photo. Every @username is unique.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-extrabold text-[#777777] dark:text-slate-400 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Yonas Asmamaw"
                    className="w-full h-12 px-4 rounded-2xl bg-[#F7F7F7] dark:bg-[#1B2B32] border-2 border-[#E5E5E5] dark:border-[#2F4651] font-bold text-sm text-[#3C3C3C] dark:text-white focus:outline-none focus:border-[#1CB0F6]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-[#777777] dark:text-slate-400 mb-1.5">
                    Unique Username
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-[#1899D6]">
                      @
                    </span>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => {
                        setLocalError('');
                        setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 24));
                      }}
                      placeholder="yonas_studies"
                      className="w-full h-12 pl-9 pr-4 rounded-2xl bg-[#F7F7F7] dark:bg-[#1B2B32] border-2 border-[#E5E5E5] dark:border-[#2F4651] font-bold text-sm text-[#3C3C3C] dark:text-white focus:outline-none focus:border-[#1CB0F6]"
                    />
                  </div>
                  <p className="mt-1.5 text-[11px] font-semibold text-[#777777] dark:text-slate-400">
                    No two students can share a username. You can change it anytime in Profile.
                  </p>
                </div>
              </div>

              <div className="mt-7 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    const clean = sanitizeUsername(username || '');
                    if (clean.length < 3) {
                      setLocalError('Choose a username with at least 3 characters.');
                      return;
                    }
                    void isUsernameAvailable(clean, null)
                      .then((free) => {
                        if (!free) {
                          setLocalError(
                            `This username (@${clean}) already exists — please change your username and pick a unique one.`,
                          );
                          return;
                        }
                        setLocalError('');
                        setStage('signup');
                      })
                      .catch(() => {
                        setLocalError(
                          'Could not verify username availability right now. Please check your connection and try again.',
                        );
                      });
                  }}
                  className="btn-3d btn-3d-green px-10 h-13 rounded-2xl font-display font-bold text-base cursor-pointer w-full sm:w-auto"
                >
                  Continue to Save Account
                </button>
              </div>
              {localError && (
                <p className="mt-3 text-xs font-bold text-[#D93636] dark:text-[#FF8585]">
                  {localError}
                </p>
              )}
            </motion.div>
          )}

          {(stage === 'signup' || stage === 'login') && (
            <motion.div
              key={stage}
              initial={{opacity: 0, y: 18}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -14}}
              transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
              className="w-full max-w-md"
            >
              <div className="flex flex-col items-center text-center mb-6">
                {stage === 'signup' ? (
                  <AvatarBadge name={name || username || 'Student'} size={92} className="ring-4 ring-[#58CC02]" />
                ) : (
                  <PipMascot mood="idle" size={112} />
                )}
                <h2 className="font-display font-bold text-3xl text-[#3C3C3C] dark:text-white mt-3">
                  {stage === 'signup' ? 'Save your progress online' : 'Welcome back!'}
                </h2>
                <p className="text-sm font-semibold text-[#777777] dark:text-slate-400 mt-1">
                  {stage === 'signup'
                    ? `@${sanitizeUsername(username || 'student_et')} · ${selectedCourse.subject} · Grade ${selectedCourse.grade}`
                    : 'Sign in with Google to restore your saved streak, XP, avatar, and Plus plan.'}
                </p>
              </div>

              {stage === 'signup' && (
                <div className="mb-4 flex flex-col gap-3">
                  <input
                    type="text"
                    placeholder="Display name (optional)"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-12 px-4 rounded-2xl bg-[#F7F7F7] dark:bg-[#1B2B32] border-2 border-[#E5E5E5] dark:border-[#2F4651] text-[#3C3C3C] dark:text-white placeholder:text-[#999999] font-semibold focus:outline-none focus:border-[#1CB0F6]"
                  />
                </div>
              )}

              {displayError && (
                <p className="mb-4 p-3 rounded-xl bg-[#FFDFE0] dark:bg-[#FF4B4B]/20 text-xs font-bold text-[#D93636] dark:text-[#FF8585]">
                  {displayError}
                </p>
              )}

              <button
                type="button"
                disabled={authBusy}
                onClick={triggerGoogleSignIn}
                className="btn-3d btn-3d-blue w-full h-14 rounded-2xl font-display font-bold text-base flex items-center justify-center gap-3 cursor-pointer"
              >
                {authBusy ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <span className="w-7 h-7 rounded-lg bg-white flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#EA4335"
                        d="M12 10.2v3.9h5.5c-.2 1.3-1.6 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.9 9.1-9.3 0-.6-.1-1.1-.2-1.6H12z"
                      />
                      <path
                        fill="#34A853"
                        d="M3.6 7.4l3.2 2.3C7.7 7.6 9.7 6 12 6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 3.4 14.6 2.5 12 2.5c-3.7 0-6.9 2.1-8.4 4.9z"
                      />
                      <path
                        fill="#4A90E2"
                        d="M12 21.5c2.5 0 4.7-.8 6.2-2.3l-2.9-2.4c-.8.6-1.9 1-3.3 1-2.5 0-4.7-1.7-5.4-4l-3.2 2.5c1.6 3.1 4.8 5.2 8.6 5.2z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M6.6 13.8c-.2-.6-.3-1.2-.3-1.8s.1-1.2.3-1.8L3.4 7.7C2.8 9 2.5 10.5 2.5 12s.3 3 .9 4.3l3.2-2.5z"
                      />
                    </svg>
                  </span>
                )}
                <span>{authBusy ? 'Signing in...' : 'Continue with Google'}</span>
              </button>

              <p className="mt-4 text-center text-xs font-semibold text-[#777777] dark:text-slate-400 leading-relaxed">
                Your progress, avatar, username, and Nimo Plus status are saved securely to your account so you can continue on any device.
              </p>

              <p className="mt-6 text-center text-sm font-semibold text-[#777777] dark:text-slate-400">
                {stage === 'signup' ? (
                  <>
                    Already have an account?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setLocalError('');
                        setStage('login');
                      }}
                      className="text-[#1899D6] font-bold hover:underline cursor-pointer"
                    >
                      Log in
                    </button>
                  </>
                ) : (
                  <>
                    New to Nimo?{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setLocalError('');
                        setStage('onboard-subject');
                      }}
                      className="text-[#58CC02] font-bold hover:underline cursor-pointer"
                    >
                      Create profile
                    </button>
                  </>
                )}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
