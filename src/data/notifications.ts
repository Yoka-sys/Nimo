import {AppState} from '../types';
import {getTodayIso} from '../utils/storage';

export type StreakAlertStatus = 'goal-hit' | 'safe' | 'at-risk' | 'start';

export interface ReminderPrefs {
  enabled: boolean;
  reminderTime: string; // e.g. "19:00"
  bannerDismissedDate: string;
}

export interface SimulatedNotification {
  id: string;
  title: string;
  body: string;
  quote: string;
  streakStatus: StreakAlertStatus;
  timeLabel: string;
  read: boolean;
}

export const MOTIVATIONAL_QUOTES: string[] = [
  'Small daily wins beat last-minute cramming every single time.',
  'Ten focused minutes today puts you ahead of yesterday’s you.',
  'Every tough formula gets easy after three quick reps.',
  'Your future ESSLCE self is cheering for today’s lesson!',
  'Consistency builds confidence—just one lesson keeps your flame alive.',
  'Great students don’t wait for motivation; they start with 5 minutes.',
  'Mistakes aren’t failures—they’re free cheat sheets for exam day.',
  'You’ve got this! One bite-sized card at a time.',
];

export const REMINDER_TIMES = [
  {value: '07:30', label: '7:30 AM · Morning'},
  {value: '13:00', label: '1:00 PM · Lunch'},
  {value: '17:30', label: '5:30 PM · After School'},
  {value: '19:30', label: '7:30 PM · Evening'},
  {value: '21:00', label: '9:00 PM · Night Review'},
];

export function getDailyQuote(seedOffset = 0): string {
  const today = getTodayIso();
  let hash = seedOffset;
  for (let i = 0; i < today.length; i++) {
    hash = (hash * 31 + today.charCodeAt(i)) | 0;
  }
  const idx = Math.abs(hash) % MOTIVATIONAL_QUOTES.length;
  return MOTIVATIONAL_QUOTES[idx];
}

export function getRandomQuote(): string {
  return MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];
}

export function getStreakAlertInfo(state: AppState): {
  status: StreakAlertStatus;
  headline: string;
  subline: string;
  quote: string;
  ctaLabel: string;
} {
  const today = getTodayIso();
  const dailyGoalXp = state.profile.dailyGoalMin * 4;
  const studiedToday = state.lastStudyDate === today || state.lessonsToday > 0;
  const goalHit = state.xpToday >= dailyGoalXp;
  const quote = getDailyQuote();

  if (goalHit) {
    return {
      status: 'goal-hit',
      headline: `Daily Goal Hit · ${state.streak}-day streak safe!`,
      subline: `Awesome job, ${state.profile.name.split(' ')[0]}! You earned ${state.xpToday} XP today.`,
      quote,
      ctaLabel: 'Bonus Practice',
    };
  }
  if (studiedToday) {
    const left = Math.max(0, dailyGoalXp - state.xpToday);
    return {
      status: 'safe',
      headline: `${state.streak}-day streak safe for today!`,
      subline: `Only ${left} XP left to hit your ${state.profile.dailyGoalMin}-min daily goal.`,
      quote,
      ctaLabel: 'Finish Goal',
    };
  }
  if (state.streak > 0) {
    return {
      status: 'at-risk',
      headline: `Keep your ${state.streak}-day streak alive!`,
      subline: `Complete just 1 quick lesson today so your flame stays roaring.`,
      quote,
      ctaLabel: 'Study Now',
    };
  }
  return {
    status: 'start',
    headline: 'Start Day 1 of your study streak!',
    subline: `Take a quick ${state.profile.dailyGoalMin}-minute lesson with Pip today.`,
    quote,
    ctaLabel: 'Start Lesson',
  };
}

const PREFS_KEY_PREFIX = 'kippy_reminder_prefs_';
const NOTIFS_KEY_PREFIX = 'kippy_sim_notifs_';

export function loadReminderPrefs(uid: string | null): ReminderPrefs {
  const fallback: ReminderPrefs = {
    enabled: true,
    reminderTime: '19:30',
    bannerDismissedDate: '',
  };
  try {
    const raw = window.localStorage.getItem(`${PREFS_KEY_PREFIX}${uid ?? 'guest'}`);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<ReminderPrefs>;
    return {
      enabled: typeof parsed.enabled === 'boolean' ? parsed.enabled : true,
      reminderTime: typeof parsed.reminderTime === 'string' ? parsed.reminderTime : '19:30',
      bannerDismissedDate:
        typeof parsed.bannerDismissedDate === 'string' ? parsed.bannerDismissedDate : '',
    };
  } catch {
    return fallback;
  }
}

export function saveReminderPrefs(uid: string | null, prefs: ReminderPrefs): void {
  try {
    window.localStorage.setItem(`${PREFS_KEY_PREFIX}${uid ?? 'guest'}`, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadSimNotifications(uid: string | null): SimulatedNotification[] {
  try {
    const raw = window.localStorage.getItem(`${NOTIFS_KEY_PREFIX}${uid ?? 'guest'}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SimulatedNotification[]) : [];
  } catch {
    return [];
  }
}

export function saveSimNotifications(
  uid: string | null,
  list: SimulatedNotification[],
): void {
  try {
    window.localStorage.setItem(
      `${NOTIFS_KEY_PREFIX}${uid ?? 'guest'}`,
      JSON.stringify(list.slice(0, 15)),
    );
  } catch {
    // Ignore storage quota errors
  }
}

export function buildStreakNotification(
  state: AppState,
  customQuote?: string,
): SimulatedNotification {
  const info = getStreakAlertInfo(state);
  const now = new Date();
  const timeLabel = now.toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'});
  return {
    id: `notif_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    title: info.headline,
    body: info.subline,
    quote: customQuote ?? getRandomQuote(),
    streakStatus: info.status,
    timeLabel,
    read: false,
  };
}
