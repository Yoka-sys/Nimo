import {AppState} from '../types';

const STORAGE_KEY = 'kippy_app_state_v2';

export function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function daysBetweenIso(fromIso: string, toIso: string): number {
  const a = Date.parse(`${fromIso.slice(0, 10)}T00:00:00Z`);
  const b = Date.parse(`${toIso.slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(a) || Number.isNaN(b)) return 0;
  return Math.max(0, Math.round((b - a) / (1000 * 60 * 60 * 24)));
}

export function applyDailyRollover(state: AppState): {
  next: AppState;
  freezeUsed: boolean;
} {
  const today = getTodayIso();
  if (!state.lastStudyDate || state.lastStudyDate === today) {
    return {next: state, freezeUsed: false};
  }
  const gap = daysBetweenIso(state.lastStudyDate, today);
  if (gap <= 0) return {next: state, freezeUsed: false};

  if (gap === 1) {
    return {
      next: {
        ...state,
        xpToday: 0,
        lessonsToday: 0,
        cheersToday: 0,
      },
      freezeUsed: false,
    };
  }

  // Missed at least 1 full day (gap >= 2)
  const missedDays = gap - 1;
  if (state.streak > 0 && state.streakFreezes >= missedDays) {
    return {
      next: {
        ...state,
        streakFreezes: Math.max(0, state.streakFreezes - missedDays),
        streakFrozen: true,
        xpToday: 0,
        lessonsToday: 0,
        cheersToday: 0,
      },
      freezeUsed: true,
    };
  }

  return {
    next: {
      ...state,
      streak: 0,
      streakFrozen: false,
      xpToday: 0,
      lessonsToday: 0,
      cheersToday: 0,
    },
    freezeUsed: false,
  };
}

export interface ExamCountdownConfig {
  label: string;
  targetDate: string; // YYYY-MM-DD
}

export function loadExamCountdown(uid: string | null): ExamCountdownConfig {
  const fallbackDate = new Date(Date.now() + 45 * 24 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);
  try {
    const raw = window.localStorage.getItem(`kippy_exam_countdown_${uid || 'local'}`);
    if (!raw) return {label: 'National / Term Exam', targetDate: fallbackDate};
    const parsed = JSON.parse(raw) as Partial<ExamCountdownConfig>;
    return {
      label: typeof parsed.label === 'string' && parsed.label.trim() ? parsed.label.trim() : 'National / Term Exam',
      targetDate: typeof parsed.targetDate === 'string' && parsed.targetDate.length >= 10 ? parsed.targetDate.slice(0, 10) : fallbackDate,
    };
  } catch {
    return {label: 'National / Term Exam', targetDate: fallbackDate};
  }
}

export function saveExamCountdown(uid: string | null, config: ExamCountdownConfig): void {
  try {
    window.localStorage.setItem(`kippy_exam_countdown_${uid || 'local'}`, JSON.stringify(config));
  } catch {
    // Safe storage no-op
  }
}

export function getSubscriptionStatus(isPlus: boolean, plusExpiresAt: string): {
  active: boolean;
  daysRemaining: number | null;
  expiringSoon: boolean;
  expired: boolean;
  formattedExpiry: string;
} {
  if (!isPlus || !plusExpiresAt) {
    return {
      active: false,
      daysRemaining: null,
      expiringSoon: false,
      expired: Boolean(plusExpiresAt),
      formattedExpiry: '',
    };
  }
  const expiresMs = Date.parse(plusExpiresAt);
  if (Number.isNaN(expiresMs)) {
    return {
      active: isPlus,
      daysRemaining: null,
      expiringSoon: false,
      expired: false,
      formattedExpiry: '',
    };
  }
  const diffMs = expiresMs - Date.now();
  const daysRemaining = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  const formattedExpiry = new Date(expiresMs).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  return {
    active: daysRemaining > 0,
    daysRemaining,
    expiringSoon: daysRemaining > 0 && daysRemaining <= 7,
    expired: daysRemaining <= 0,
    formattedExpiry,
  };
}

export function createInitialState(): AppState {
  return {
    isAuthenticated: false,
    uid: null,
    activeCourseId: 'g9-phys',
    completedLessonIds: ['g9-phys-u1-l1', 'g9-phys-u1-l2'],
    xp: 285,
    weeklyXp: 285,
    xpToday: 15,
    gems: 180,
    hearts: 5,
    maxHearts: 5,
    streak: 5,
    streakFreezes: 1,
    streakFrozen: false,
    lastStudyDate: getTodayIso(),
    lessonsToday: 1,
    cheersToday: 1,
    perfectLessons: 0,
    isPlus: false,
    plusPlan: null,
    plusExpiresAt: '',
    claimedQuestIds: [],
    cheeredPostIds: [],
    bookmarkedPostIds: ['feed-3'],
    cheeredPeerIds: [],
    openedChestIds: [],
    collectedCardIds: [],
    examHistory: [],
    customFeedPosts: [],
    weeklyActivity: [
      {day: 'Mon', xp: 40},
      {day: 'Tue', xp: 55},
      {day: 'Wed', xp: 30},
      {day: 'Thu', xp: 65},
      {day: 'Fri', xp: 45},
      {day: 'Sat', xp: 35},
      {day: 'Sun', xp: 15},
    ],
    mistakeLog: [
      {
        lessonTitle: 'SI Base Units',
        courseTitle: 'Physics · G9',
        prompt: 'The SI unit of thermodynamic temperature is the ____.',
        explanation: 'Celsius is used in everyday weather reports, while the SI base unit is kelvin (K).',
      },
    ],
    profile: {
      name: 'Student',
      username: '',
      email: '',
      school: 'Addis Ababa · Grade 9',
      avatarId: 'initials',
      avatarColor: '#1CB0F6',
      dailyGoalMin: 10,
      pace: 'visual',
      soundEnabled: true,
      theme: 'light',
    },
  };
}

export function sanitizeUsername(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .replace(/^@+/, '')
    .replace(/[^a-z0-9_]/g, '_')
    .replace(/_+/g, '_')
    .slice(0, 24);
  if (cleaned.length >= 3) return cleaned;
  return `${cleaned || 'student'}_et`.slice(0, 24);
}

export function loadAppState(): AppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const defaults = createInitialState();
    return {
      ...defaults,
      ...parsed,
      profile: {
        ...defaults.profile,
        ...(parsed.profile ?? {}),
      },
    };
  } catch {
    return createInitialState();
  }
}

export function saveAppState(state: AppState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

export interface CustomProfileMedia {
  photoDataUrl: string | null;
  bannerDataUrl: string | null;
}

function getMediaKey(uid: string | null): string {
  return `kippy_custom_media_${uid || 'local'}`;
}

export function loadCustomMedia(uid: string | null): CustomProfileMedia {
  try {
    const raw = window.localStorage.getItem(getMediaKey(uid));
    if (!raw) return {photoDataUrl: null, bannerDataUrl: null};
    const parsed = JSON.parse(raw) as Partial<CustomProfileMedia>;
    return {
      photoDataUrl: typeof parsed.photoDataUrl === 'string' ? parsed.photoDataUrl : null,
      bannerDataUrl: typeof parsed.bannerDataUrl === 'string' ? parsed.bannerDataUrl : null,
    };
  } catch {
    return {photoDataUrl: null, bannerDataUrl: null};
  }
}

export function saveCustomMedia(uid: string | null, media: CustomProfileMedia): void {
  try {
    window.localStorage.setItem(getMediaKey(uid), JSON.stringify(media));
  } catch {
    // Ignore storage quota issues
  }
}

export async function compressImageFile(
  file: File,
  maxWidth: number,
  maxHeight: number,
  quality = 0.82,
): Promise<string> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read file.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Could not decode image.'));
    el.src = dataUrl;
  });

  const ratio = Math.min(1, maxWidth / img.width, maxHeight / img.height);
  const w = Math.max(1, Math.round(img.width * ratio));
  const h = Math.max(1, Math.round(img.height * ratio));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return dataUrl;
  ctx.drawImage(img, 0, 0, w, h);
  return canvas.toDataURL('image/jpeg', quality);
}
