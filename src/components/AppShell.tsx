import {ReactNode, useRef, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'framer-motion';
import {
  BookOpenText,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Crown,
  FileText,
  Flame,
  Gem,
  Heart,
  Infinity as InfinityIcon,
  Map,
  Moon,
  Snowflake,
  Sun,
  Trophy,
  User,
  Users,
  X,
} from 'lucide-react';
import {COURSES, getCourseById} from '../data/curriculum';
import {getGradeFromCourseId} from '../lib/socialSync';
import {AppState, Course, GradeLevel, TabId} from '../types';
import {mergeCoursesById} from '../utils/merge';
import {getSubscriptionStatus} from '../utils/storage';
import {PlusBadge} from './PlusBadge';
import {OfflineIndicator} from './PWAInstallButton';

interface AppShellProps {
  state: AppState;
  activeTab: TabId;
  tabDirection?: 1 | -1;
  customCourses?: Course[];
  socialUnreadCount?: number;
  notifUnreadCount?: number;
  showDailyBanner?: boolean;
  onDismissDailyBanner?: () => void;
  onOpenNotifications?: () => void;
  onSelectTab: (tab: TabId) => void;
  onSelectCourse: (courseId: string) => void;
  onRefillHearts: () => void;
  onGoPlus: () => void;
  onToggleTheme: () => void;
  children: ReactNode;
}


const NAV_ITEMS: {
  id: TabId;
  label: string;
  icon: typeof Map;
  activeColor: string;
  activeBg: string;
}[] = [
  {
    id: 'learn',
    label: 'Learn',
    icon: Map,
    activeColor: 'text-[#1899D6] dark:text-[#38BDF8]',
    activeBg: 'bg-[#DDF4FF] dark:bg-[#1CB0F6]/20 border-[#84D8FF] dark:border-[#1CB0F6]/50',
  },
  {
    id: 'notes',
    label: 'Notes',
    icon: BookOpenText,
    activeColor: 'text-[#2F7D00] dark:text-[#89E219]',
    activeBg: 'bg-[#D7FFB8] dark:bg-[#58CC02]/20 border-[#89E219] dark:border-[#58CC02]/50',
  },
  {
    id: 'exam',
    label: 'Exam Room',
    icon: FileText,
    activeColor: 'text-[#5E3FE0] dark:text-[#C5B7FF]',
    activeBg: 'bg-[#EFEAFF] dark:bg-[#7B5CFF]/25 border-[#B6A4FF] dark:border-[#7B5CFF]/60',
  },
  {
    id: 'social',
    label: 'Social',
    icon: Users,
    activeColor: 'text-[#0F766E] dark:text-[#5EEAD4]',
    activeBg: 'bg-[#CCFBF1] dark:bg-[#0D9488]/25 border-[#5EEAD4] dark:border-[#0D9488]/50',
  },
  {
    id: 'quests',
    label: 'Quests',
    icon: Trophy,
    activeColor: 'text-[#D97706] dark:text-[#FFC800]',
    activeBg: 'bg-[#FFF4D6] dark:bg-[#FFC800]/20 border-[#FFC800] dark:border-[#FFC800]/50',
  },
  {
    id: 'plus',
    label: 'Nimo Plus',
    icon: Crown,
    activeColor: 'text-[#5E3FE0] dark:text-[#B6A4FF]',
    activeBg: 'bg-[#EFEAFF] dark:bg-[#7B5CFF]/25 border-[#B6A4FF] dark:border-[#7B5CFF]/60',
  },
  {
    id: 'profile',
    label: 'Profile',
    icon: User,
    activeColor: 'text-[#FF6B2B] dark:text-[#FFA26B]',
    activeBg: 'bg-[#FFF0E5] dark:bg-[#FF9600]/20 border-[#FFB280] dark:border-[#FF9600]/50',
  },
];

export const TAB_ORDER: TabId[] = NAV_ITEMS.map((n) => n.id);

export function getTabDirection(from: TabId, to: TabId): 1 | -1 {
  const fromIdx = TAB_ORDER.indexOf(from);
  const toIdx = TAB_ORDER.indexOf(to);
  if (fromIdx === -1 || toIdx === -1 || fromIdx === toIdx) return 1;
  const n = TAB_ORDER.length;
  const forwardSteps = (toIdx - fromIdx + n) % n;
  return forwardSteps <= n / 2 ? 1 : -1;
}

const ACCENT_DOT: Record<string, string> = {
  green: 'bg-[#58CC02]',
  blue: 'bg-[#1CB0F6]',
  orange: 'bg-[#FF9600]',
  purple: 'bg-[#7B5CFF]',
  teal: 'bg-[#0D9488]',
};

export function AppShell({
  state,
  activeTab,
  tabDirection,
  customCourses = [],
  socialUnreadCount = 0,
  onSelectTab,
  onSelectCourse,
  onRefillHearts,
  onGoPlus,
  onToggleTheme,
  children,
}: AppShellProps) {
  const [courseModalOpen, setCourseModalOpen] = useState(false);
  const [heartsModalOpen, setHeartsModalOpen] = useState(false);
  const [gradeFilter, setGradeFilter] = useState<GradeLevel>(() =>
    getGradeFromCourseId(state.activeCourseId),
  );

  const allCourses = mergeCoursesById(COURSES, customCourses);
  const availableGrades = Array.from(new Set(allCourses.map((c) => c.grade))).sort(
    (a, b) => a - b,
  );
  const effectiveGradeFilter: GradeLevel = availableGrades.includes(gradeFilter)
    ? gradeFilter
    : availableGrades[0] ?? 9;
  const activeCourse =
    allCourses.find((c) => c.id === state.activeCourseId) ??
    getCourseById(state.activeCourseId);
  const filteredCourses = allCourses.filter((c) => c.grade === effectiveGradeFilter);

  const dailyGoalXp = state.profile.dailyGoalMin * 4;
  const dailyPct = Math.min(100, Math.round((state.xpToday / dailyGoalXp) * 100));
  const subStatus = getSubscriptionStatus(state.isPlus, state.plusExpiresAt);
  const isFrozen = Boolean(state.streakFrozen && state.streak > 0);
  const reduceMotion = useReducedMotion();
  const prevTabRef = useRef<TabId>(activeTab);
  const computedDirRef = useRef<1 | -1>(1);
  if (prevTabRef.current !== activeTab) {
    computedDirRef.current = getTabDirection(prevTabRef.current, activeTab);
    prevTabRef.current = activeTab;
  }
  const navDir: 1 | -1 = tabDirection ?? computedDirRef.current;

  const totalNav = NAV_ITEMS.length;
  const activeNavIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.id === activeTab),
  );
  const prevNavItem = NAV_ITEMS[(activeNavIndex - 1 + totalNav) % totalNav];
  const centerNavItem = NAV_ITEMS[activeNavIndex];
  const nextNavItem = NAV_ITEMS[(activeNavIndex + 1) % totalNav];

  return (
    <div className="min-h-screen bg-white dark:bg-[#131F24] text-[#3C3C3C] dark:text-slate-100 flex transition-colors">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 border-r-2 border-[#E5E5E5] dark:border-[#24363F] bg-white dark:bg-[#131F24] sticky top-0 h-screen px-4 py-5 justify-between">
        <div>
          <button
            type="button"
            onClick={() => onSelectTab('learn')}
            className="flex items-center gap-2.5 px-3 mb-7 cursor-pointer group"
          >
            <img
              src={isFrozen ? '/icons/nimo-ice.png' : '/icons/nimo-happy.png'}
              alt="Nimo"
              className="h-10 w-10 rounded-xl shadow-[0_3px_0_rgba(0,0,0,0.16)] group-hover:scale-105 transition-transform object-cover"
            />
            <span className="font-display font-bold text-3xl tracking-tight text-[#1CB0F6] dark:text-[#38BDF8] whitespace-nowrap">
              Nimo
            </span>
            {subStatus.active && <PlusBadge compact />}
          </button>

          <nav className="flex flex-col gap-2" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`relative flex items-center gap-3.5 px-4 h-12 rounded-2xl border-2 font-bold text-[15px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? `${item.activeColor} border-transparent`
                      : 'border-transparent text-[#777777] dark:text-slate-400 hover:bg-[#F7F7F7] dark:hover:bg-[#1B2B32] hover:text-[#3C3C3C] dark:hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="sidebar-active-pill"
                      transition={
                        reduceMotion
                          ? {duration: 0.12}
                          : {type: 'spring', stiffness: 360, damping: 30}
                      }
                      className={`absolute inset-0 -z-10 rounded-2xl border-2 ${item.activeBg}`}
                    />
                  )}
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{item.label}</span>
                  {item.id === 'exam' && !subStatus.active && (
                    <Crown className="w-3.5 h-3.5 text-[#7B5CFF] ml-auto" />
                  )}
                  {item.id === 'social' && socialUnreadCount > 0 && (
                    <span className="ml-auto min-w-[20px] h-5 px-1.5 rounded-full bg-[#FF4B4B] text-white text-[10px] font-extrabold flex items-center justify-center tabular-nums">
                      {socialUnreadCount > 9 ? '9+' : socialUnreadCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Compact Sidebar Daily Goal Summary */}
        <div className="p-4 rounded-2xl bg-[#F7F7F7] dark:bg-[#1B2B32] border-2 border-[#E5E5E5] dark:border-[#2F4651]">
          <div className="flex items-center justify-between text-xs font-bold text-[#777777] dark:text-slate-400 mb-2">
            <span>Daily goal</span>
            <span className="text-[#3C3C3C] dark:text-white tabular-nums">
              {state.xpToday}/{dailyGoalXp} XP
            </span>
          </div>
          <div className="h-3 bg-[#E5E5E5] dark:bg-[#24363F] rounded-full overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${isFrozen ? 'bg-[#1CB0F6]' : 'bg-[#FFC800]'}`}
              initial={false}
              animate={{width: `${dailyPct}%`}}
              transition={{type: 'spring', stiffness: 240, damping: 24}}
            />
          </div>
          <p className="mt-2.5 text-xs font-semibold text-[#777777] dark:text-slate-400 leading-snug">
            {isFrozen
              ? 'Streak frozen in ice! Finish 1 lesson today to unfreeze.'
              : dailyPct >= 100
                ? 'Goal hit! Keep the flame roaring.'
                : `${Math.max(0, dailyGoalXp - state.xpToday)} XP left for today.`}
          </p>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Clean Persistent Top Bar (no notification bell!) */}
        <header className="sticky top-0 z-30 h-14 lg:h-16 bg-white/95 dark:bg-[#131F24]/95 backdrop-blur-md border-b-2 border-[#E5E5E5] dark:border-[#24363F] px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() => {
              setGradeFilter(getGradeFromCourseId(state.activeCourseId));
              setCourseModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-2.5 sm:px-3.5 h-10 rounded-xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] hover:bg-[#F7F7F7] dark:hover:bg-[#24363F] transition-colors cursor-pointer whitespace-nowrap shrink-0 max-w-[165px] sm:max-w-none"
            aria-label="Switch course"
          >
            <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${ACCENT_DOT[activeCourse.accent]}`} />
            <span className="font-display font-bold text-sm text-[#3C3C3C] dark:text-white truncate">
              {activeCourse.shortTitle}
            </span>
            <ChevronDown className="w-4 h-4 text-[#777777] dark:text-slate-400 shrink-0" />
          </button>

          <div className="flex items-center gap-1.5 sm:gap-3.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              className="w-9 h-9 rounded-xl hover:bg-[#F7F7F7] dark:hover:bg-[#1B2B32] flex items-center justify-center text-[#777777] dark:text-slate-300 cursor-pointer shrink-0"
              aria-label={state.profile.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={state.profile.theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {state.profile.theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#FFC800]" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('profile')}
              className={`inline-flex items-center gap-1 min-h-[38px] px-2 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isFrozen
                  ? 'bg-[#E0F5FF] dark:bg-[#1CB0F6]/20 ring-1 ring-[#1CB0F6]/50'
                  : 'hover:bg-[#F7F7F7] dark:hover:bg-[#1B2B32]'
              }`}
              title={isFrozen ? 'Streak protected by Ice Freeze!' : 'Daily streak'}
            >
              {isFrozen ? (
                <Snowflake className="w-4 h-4 text-[#1CB0F6] shrink-0 animate-pulse" />
              ) : (
                <Flame
                  className={`w-5 h-5 shrink-0 ${
                    state.streak > 0 ? 'text-[#FF9600] fill-[#FF9600] animate-flame' : 'text-[#AFAFAF]'
                  }`}
                />
              )}
              <span
                className={`font-display font-bold text-sm sm:text-base tabular-nums ${
                  isFrozen
                    ? 'text-[#0284C7] dark:text-[#38BDF8]'
                    : state.streak > 0
                      ? 'text-[#FF9600]'
                      : 'text-[#AFAFAF]'
                }`}
              >
                {state.streak}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('quests')}
              className="inline-flex items-center gap-1 min-h-[40px] px-1 rounded-xl hover:bg-[#F7F7F7] dark:hover:bg-[#1B2B32] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title="Gems"
            >
              <Gem className="w-5 h-5 text-[#1CB0F6] fill-[#1CB0F6]/20 shrink-0" />
              <span className="font-display font-bold text-sm sm:text-base text-[#1CB0F6] tabular-nums">
                {state.gems}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setHeartsModalOpen(true)}
              className="inline-flex items-center gap-1 min-h-[40px] px-1 rounded-xl hover:bg-[#F7F7F7] dark:hover:bg-[#1B2B32] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title="Hearts / Lives"
            >
              <Heart className="w-5 h-5 text-[#FF4B4B] fill-[#FF4B4B] shrink-0" />
              <span className="font-display font-bold text-sm sm:text-base text-[#FF4B4B] tabular-nums">
                {subStatus.active ? <InfinityIcon className="w-5 h-5" /> : state.hearts}
              </span>
            </button>
          </div>
        </header>

        {/* Active View Content */}
        <main className="flex-1 w-full pb-28 lg:pb-10 overflow-x-clip">{children}</main>
      </div>

      {/* Mobile 3-Slot Center-Disc Rotating Navigation Bar (displays 3 tabs at a time across all 7) */}
      <nav
        aria-label="Mobile rotating navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 pb-safe bg-white/95 dark:bg-[#131F24]/95 backdrop-blur-md border-t-2 border-[#E5E5E5] dark:border-[#24363F] shadow-[0_-6px_24px_rgba(0,0,0,0.06)]"
      >
        <motion.div
          className="max-w-md mx-auto px-1.5 pt-1.5 pb-1 flex items-center justify-between gap-0.5 touch-pan-y"
          onPanEnd={(_e, info) => {
            if (info.offset.x < -36 || info.velocity.x < -260) {
              onSelectTab(nextNavItem.id);
            } else if (info.offset.x > 36 || info.velocity.x > 260) {
              onSelectTab(prevNavItem.id);
            }
          }}
        >
          {/* Rotate Left */}
          <button
            type="button"
            onClick={() => onSelectTab(prevNavItem.id)}
            aria-label={`Previous tab (${prevNavItem.label})`}
            className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-2xl flex items-center justify-center text-[#777777] dark:text-slate-400 hover:bg-[#F7F7F7] dark:hover:bg-[#1B2B32] cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Left Neighbor Disc Slot */}
          <div className="relative flex-1 min-w-0 flex justify-center overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false} custom={navDir}>
              {(() => {
                const PrevIcon = prevNavItem.icon;
                const prevLabel =
                  prevNavItem.id === 'plus'
                    ? 'Plus'
                    : prevNavItem.id === 'exam'
                      ? 'Exams'
                      : prevNavItem.label;
                return (
                  <motion.button
                    key={`left-${prevNavItem.id}`}
                    type="button"
                    custom={navDir}
                    variants={{
                      enter: (d: 1 | -1) =>
                        reduceMotion
                          ? {opacity: 0}
                          : {x: d * 26, y: 6, scale: 0.86, opacity: 0},
                      center: {x: 0, y: 2, scale: 1, opacity: 0.82},
                      exit: (d: 1 | -1) =>
                        reduceMotion
                          ? {opacity: 0}
                          : {x: d * -26, y: 6, scale: 0.86, opacity: 0},
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={
                      reduceMotion
                        ? {duration: 0.14}
                        : {type: 'spring', stiffness: 420, damping: 32, mass: 0.8}
                    }
                    onClick={() => onSelectTab(prevNavItem.id)}
                    className="w-full min-w-0 min-h-[44px] py-1 px-2 rounded-2xl flex flex-col items-center justify-center text-[#777777] dark:text-slate-400 hover:text-[#3C3C3C] dark:hover:text-white transition-colors cursor-pointer"
                  >
                    <div className="relative">
                      <PrevIcon className="w-4 h-4 shrink-0" />
                      {prevNavItem.id === 'social' && socialUnreadCount > 0 && (
                        <span className="absolute -top-1.5 -right-2 min-w-[14px] h-[14px] px-1 rounded-full bg-[#FF4B4B] text-white text-[8px] font-extrabold flex items-center justify-center">
                          {socialUnreadCount > 9 ? '9+' : socialUnreadCount}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-bold mt-0.5 truncate max-w-full">
                      {prevLabel}
                    </span>
                  </motion.button>
                );
              })()}
            </AnimatePresence>
          </div>

          {/* Center Active Elevated Disc Slot */}
          <div className="relative shrink-0 min-w-[104px] flex justify-center">
            <AnimatePresence mode="popLayout" initial={false} custom={navDir}>
              {(() => {
                const CenterIcon = centerNavItem.icon;
                const centerLabel =
                  centerNavItem.id === 'plus'
                    ? 'Plus'
                    : centerNavItem.id === 'exam'
                      ? 'Exams'
                      : centerNavItem.label;
                return (
                  <motion.button
                    key={centerNavItem.id}
                    type="button"
                    custom={navDir}
                    onClick={() => onSelectTab(centerNavItem.id)}
                    variants={{
                      enter: (d: 1 | -1) =>
                        reduceMotion
                          ? {opacity: 0}
                          : {x: d * 36, y: 8, rotate: d * 6, scale: 0.84, opacity: 0},
                      center: {x: 0, y: 0, rotate: 0, scale: 1, opacity: 1},
                      exit: (d: 1 | -1) =>
                        reduceMotion
                          ? {opacity: 0}
                          : {x: d * -36, y: 8, rotate: d * -6, scale: 0.84, opacity: 0},
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={
                      reduceMotion
                        ? {duration: 0.14}
                        : {type: 'spring', stiffness: 420, damping: 30, mass: 0.85}
                    }
                    className={`relative -mt-4 min-w-[104px] min-h-[54px] px-4 py-1.5 rounded-3xl border-2 flex flex-col items-center justify-center shadow-[0_6px_16px_rgba(0,0,0,0.12)] cursor-pointer shrink-0 ${centerNavItem.activeBg} ${centerNavItem.activeColor}`}
                  >
                    <div className="relative">
                      <CenterIcon className="w-5 h-5 shrink-0 stroke-[2.4]" />
                      {centerNavItem.id === 'social' && socialUnreadCount > 0 && (
                        <span className="absolute -top-1.5 -right-2.5 min-w-[15px] h-[15px] px-1 rounded-full bg-[#FF4B4B] text-white text-[9px] font-extrabold flex items-center justify-center tabular-nums">
                          {socialUnreadCount > 9 ? '9+' : socialUnreadCount}
                        </span>
                      )}
                    </div>
                    <span className="font-display text-[11px] font-extrabold mt-0.5 whitespace-nowrap">
                      {centerLabel}
                    </span>
                  </motion.button>
                );
              })()}
            </AnimatePresence>
          </div>

          {/* Right Neighbor Disc Slot */}
          <div className="relative flex-1 min-w-0 flex justify-center overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false} custom={navDir}>
              {(() => {
                const NextIcon = nextNavItem.icon;
                const nextLabel =
                  nextNavItem.id === 'plus'
                    ? 'Plus'
                    : nextNavItem.id === 'exam'
                      ? 'Exams'
                      : nextNavItem.label;
                return (
                  <motion.button
                    key={`right-${nextNavItem.id}`}
                    type="button"
                    custom={navDir}
                    variants={{
                      enter: (d: 1 | -1) =>
                        reduceMotion
                          ? {opacity: 0}
                          : {x: d * 26, y: 6, scale: 0.86, opacity: 0},
                      center: {x: 0, y: 2, scale: 1, opacity: 0.82},
                      exit: (d: 1 | -1) =>
                        reduceMotion
                          ? {opacity: 0}
                          : {x: d * -26, y: 6, scale: 0.86, opacity: 0},
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={
                      reduceMotion
                        ? {duration: 0.14}
                        : {type: 'spring', stiffness: 420, damping: 32, mass: 0.8}
                    }
                    onClick={() => onSelectTab(nextNavItem.id)}
                    className="w-full min-w-0 min-h-[44px] py-1 px-2 rounded-2xl flex flex-col items-center justify-center text-[#777777] dark:text-slate-400 hover:text-[#3C3C3C] dark:hover:text-white transition-colors cursor-pointer"
                  >
                    <div className="relative">
                      <NextIcon className="w-4 h-4 shrink-0" />
                      {nextNavItem.id === 'social' && socialUnreadCount > 0 && (
                        <span className="absolute -top-1.5 -right-2 min-w-[14px] h-[14px] px-1 rounded-full bg-[#FF4B4B] text-white text-[8px] font-extrabold flex items-center justify-center">
                          {socialUnreadCount > 9 ? '9+' : socialUnreadCount}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-bold mt-0.5 truncate max-w-full">
                      {nextLabel}
                    </span>
                  </motion.button>
                );
              })()}
            </AnimatePresence>
          </div>

          {/* Rotate Right */}
          <button
            type="button"
            onClick={() => onSelectTab(nextNavItem.id)}
            aria-label={`Next tab (${nextNavItem.label})`}
            className="w-11 h-11 min-w-[44px] min-h-[44px] rounded-2xl flex items-center justify-center text-[#777777] dark:text-slate-400 hover:bg-[#F7F7F7] dark:hover:bg-[#1B2B32] cursor-pointer shrink-0"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>

        {/* 7-Position Dial Indicators so all 7 tabs stay visible & one tap away */}
        <div className="flex items-center justify-center gap-1.5 pb-1.5">
          {NAV_ITEMS.map((item) => {
            const isCurrent = item.id === activeTab;
            const showDotUnread = item.id === 'social' && socialUnreadCount > 0 && !isCurrent;
            return (
              <button
                key={`dial-${item.id}`}
                type="button"
                onClick={() => onSelectTab(item.id)}
                title={item.label}
                aria-label={`Switch to ${item.label}`}
                className={`relative h-1.5 rounded-full transition-[width,background-color] cursor-pointer ${
                  isCurrent
                    ? 'w-5 bg-transparent'
                    : showDotUnread
                      ? 'w-2 bg-[#FF4B4B]'
                      : 'w-2 bg-[#D5D5D5] dark:bg-[#2F4651] hover:bg-[#AFAFAF]'
                }`}
              >
                {isCurrent && (
                  <motion.span
                    layoutId="mobile-dial-active"
                    transition={
                      reduceMotion
                        ? {duration: 0.12}
                        : {type: 'spring', stiffness: 450, damping: 32}
                    }
                    className="absolute inset-0 rounded-full bg-[#1CB0F6] dark:bg-[#38BDF8]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Course Selector Modal — strictly Grades 9–12 (no All Grades button) */}
      <AnimatePresence>
        {courseModalOpen && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setCourseModalOpen(false)}
          >
            <motion.div
              initial={{y: 40, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: 40, opacity: 0}}
              transition={{type: 'spring', stiffness: 320, damping: 28}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl bg-white dark:bg-[#1B2B32] rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 max-h-[85vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white">
                    Grade 9–12 Textbooks
                  </h2>
                  <p className="text-xs font-semibold text-[#777777] dark:text-slate-400">
                    Ethiopian New Curriculum · Choose your grade
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCourseModalOpen(false)}
                  className="w-10 h-10 rounded-xl hover:bg-[#F7F7F7] dark:hover:bg-[#24363F] flex items-center justify-center cursor-pointer text-[#777777] dark:text-slate-300"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {availableGrades.length > 1 && (
                <div className="flex items-center gap-1 p-1 bg-[#F7F7F7] dark:bg-[#131F24] rounded-xl mb-4">
                  {availableGrades.map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGradeFilter(g)}
                      className={`flex-1 py-2 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer min-h-[38px] transition-colors ${
                        effectiveGradeFilter === g
                          ? 'bg-white dark:bg-[#24363F] text-[#1899D6] dark:text-[#38BDF8] shadow-sm'
                          : 'text-[#777777] dark:text-slate-400'
                      }`}
                    >
                      Grade {g}
                    </button>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filteredCourses.map((course) => {
                  const isCurrent = course.id === state.activeCourseId;
                  const totalLessons = course.units.reduce((acc, u) => acc + u.lessons.length, 0);
                  const doneCount = course.units.reduce(
                    (acc, u) =>
                      acc + u.lessons.filter((l) => state.completedLessonIds.includes(l.id)).length,
                    0,
                  );
                  return (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => {
                        onSelectCourse(course.id);
                        setCourseModalOpen(false);
                        onSelectTab('learn');
                      }}
                      className={`btn-3d p-4 rounded-2xl border-2 text-left cursor-pointer flex items-start justify-between gap-2 ${
                        isCurrent
                          ? 'bg-[#DDF4FF] dark:bg-[#1CB0F6]/20 border-[#1CB0F6] shadow-[0_4px_0_#1899D6]'
                          : 'bg-white dark:bg-[#131F24] border-[#E5E5E5] dark:border-[#2F4651] shadow-[0_4px_0_#E5E5E5] dark:shadow-[0_4px_0_#0F1A1E]'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-bold text-[#777777] dark:text-slate-400">
                          Grade {course.grade} · {course.code}
                        </div>
                        <div className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white">
                          {course.subject}
                        </div>
                        <div className="text-xs font-semibold text-[#777777] dark:text-slate-400 mt-1 tabular-nums">
                          {doneCount} / {totalLessons} lessons done
                        </div>
                      </div>
                      {isCurrent && (
                        <span className="w-6 h-6 rounded-full bg-[#1CB0F6] text-white flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hearts Drawer Modal */}
      <AnimatePresence>
        {heartsModalOpen && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setHeartsModalOpen(false)}
          >
            <motion.div
              initial={{y: 40, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: 40, opacity: 0}}
              transition={{type: 'spring', stiffness: 320, damping: 28}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-white dark:bg-[#1B2B32] rounded-t-3xl sm:rounded-3xl p-6 text-center"
            >
              <div className="flex justify-center gap-1.5 mb-3">
                {Array.from({length: state.maxHearts}).map((_, idx) => (
                  <Heart
                    key={idx}
                    className={`w-7 h-7 ${
                      subStatus.active || idx < state.hearts
                        ? 'text-[#FF4B4B] fill-[#FF4B4B]'
                        : 'text-[#E5E5E5] dark:text-[#2F4651] fill-[#E5E5E5] dark:fill-[#2F4651]'
                    }`}
                  />
                ))}
              </div>
              <h3 className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white">
                {subStatus.active ? 'Unlimited Hearts' : `${state.hearts} of ${state.maxHearts} Hearts`}
              </h3>
              <p className="text-sm font-semibold text-[#777777] dark:text-slate-400 mt-1.5 mb-6">
                {subStatus.active
                  ? 'You have Nimo Plus active. Practice fearlessly with no heart limits.'
                  : 'Wrong answers cost 1 heart. Refill anytime with gems or upgrade with Telebirr or CBE.'}
              </p>

              <div className="flex flex-col gap-3">
                {!subStatus.active && state.hearts < state.maxHearts && (
                  <button
                    type="button"
                    disabled={state.gems < 50}
                    onClick={() => {
                      onRefillHearts();
                      setHeartsModalOpen(false);
                    }}
                    className="btn-3d btn-3d-blue w-full h-12 rounded-2xl font-display font-bold text-sm cursor-pointer"
                  >
                    Refill Full Hearts · 50 Gems
                  </button>
                )}
                {!subStatus.active && (
                  <button
                    type="button"
                    onClick={() => {
                      setHeartsModalOpen(false);
                      onGoPlus();
                    }}
                    className="btn-3d btn-3d-purple w-full h-12 rounded-2xl font-display font-bold text-sm cursor-pointer"
                  >
                    Get Unlimited Hearts
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setHeartsModalOpen(false)}
                  className="btn-3d btn-3d-white w-full h-11 rounded-2xl font-bold text-sm cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <OfflineIndicator />
    </div>
  );
}
