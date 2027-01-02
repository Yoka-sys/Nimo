import {getTodayIso} from './storage';

export const FREE_DAILY_AI_CREDITS = 10;

export interface AiCreditsState {
  used: number;
  remaining: number;
  limit: number;
  unlimited: boolean;
  date: string;
}

function getCreditsKey(uid: string | null | undefined, date: string): string {
  const safeUid = uid && uid.trim() ? uid.trim() : 'guest';
  return `nimo_ai_credits_${safeUid}_${date}`;
}

export function getAiCreditsUsedToday(uid: string | null | undefined): number {
  const today = getTodayIso();
  try {
    const raw = window.localStorage.getItem(getCreditsKey(uid, today));
    const parsed = raw ? Number(raw) : 0;
    if (!Number.isFinite(parsed) || parsed < 0) return 0;
    return Math.floor(parsed);
  } catch {
    return 0;
  }
}

export function getAiCreditsState(
  uid: string | null | undefined,
  isPlus: boolean,
): AiCreditsState {
  const today = getTodayIso();
  if (isPlus) {
    return {
      used: getAiCreditsUsedToday(uid),
      remaining: Infinity,
      limit: FREE_DAILY_AI_CREDITS,
      unlimited: true,
      date: today,
    };
  }
  const used = getAiCreditsUsedToday(uid);
  const remaining = Math.max(0, FREE_DAILY_AI_CREDITS - used);
  return {
    used,
    remaining,
    limit: FREE_DAILY_AI_CREDITS,
    unlimited: false,
    date: today,
  };
}

/**
 * Consumes 1 daily credit for free users. Returns updated credits state
 * and whether the request is allowed. Plus users always succeed with unlimited chats.
 */
export function consumeAiCredit(
  uid: string | null | undefined,
  isPlus: boolean,
): {allowed: boolean; credits: AiCreditsState} {
  const current = getAiCreditsState(uid, isPlus);
  if (isPlus) {
    return {allowed: true, credits: current};
  }
  if (current.remaining <= 0) {
    return {allowed: false, credits: current};
  }
  const nextUsed = current.used + 1;
  try {
    window.localStorage.setItem(getCreditsKey(uid, current.date), String(nextUsed));
  } catch {
    // Graceful no-op on storage quota
  }
  return {
    allowed: true,
    credits: {
      used: nextUsed,
      remaining: Math.max(0, FREE_DAILY_AI_CREDITS - nextUsed),
      limit: FREE_DAILY_AI_CREDITS,
      unlimited: false,
      date: current.date,
    },
  };
}

export function formatCreditsLabel(credits: AiCreditsState): string {
  if (credits.unlimited) return 'Unlimited · Plus';
  return `${credits.remaining}/${credits.limit} left today`;
}
