import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {AppState, PaymentRequest} from '../types';
import {sanitizeUsername} from '../utils/storage';
import {db, handleFirestoreError, OperationType} from './firebase';

export const PAYMENT_ACCOUNTS = {
  telebirr: {
    label: 'Telebirr',
    number: '0935179292',
    name: 'Yonas Asmamaw',
  },
  cbe: {
    label: 'CBE (Commercial Bank of Ethiopia)',
    number: '1000785196426',
    name: 'Yonas Asmamaw',
  },
};

export const PLAN_PRICES_ETB = {
  monthly: 199 as const,
  annual: 1499 as const,
};

function toSafeStringList(arr: string[], maxLen: number): string[] {
  return arr.filter((item) => typeof item === 'string').slice(0, maxLen);
}

export function buildUserDocPayload(uid: string, state: AppState) {
  return {
    uid,
    name: state.profile.name.trim().slice(0, 60) || 'Student',
    username: sanitizeUsername(state.profile.username),
    email: state.profile.email.trim().slice(0, 120),
    school: state.profile.school.trim().slice(0, 80),
    avatarId: state.profile.avatarId || 'pip-fox',
    avatarColor: state.profile.avatarColor || '#58CC02',
    dailyGoalMin: state.profile.dailyGoalMin,
    pace: state.profile.pace,
    soundEnabled: Boolean(state.profile.soundEnabled),
    theme: state.profile.theme === 'dark' ? 'dark' : 'light',
    activeCourseId: state.activeCourseId.slice(0, 32),
    completedLessonIds: toSafeStringList(state.completedLessonIds, 150),
    xp: Math.max(0, Math.min(10000000, Math.round(state.xp))),
    weeklyXp: Math.max(0, Math.min(10000000, Math.round(state.weeklyXp))),
    xpToday: Math.max(0, Math.min(100000, Math.round(state.xpToday))),
    gems: Math.max(0, Math.min(1000000, Math.round(state.gems))),
    hearts: Math.max(0, Math.min(5, Math.round(state.hearts))),
    streak: Math.max(0, Math.min(100000, Math.round(state.streak))),
    streakFreezes: Math.max(0, Math.min(100, Math.round(state.streakFreezes))),
    streakFrozen: Boolean(state.streakFrozen),
    lastStudyDate: state.lastStudyDate.slice(0, 20),
    lessonsToday: Math.max(0, Math.min(500, Math.round(state.lessonsToday))),
    cheersToday: Math.max(0, Math.min(500, Math.round(state.cheersToday))),
    perfectLessons: Math.max(0, Math.min(50000, Math.round(state.perfectLessons))),
    claimedQuestIds: toSafeStringList(state.claimedQuestIds, 50),
    cheeredPostIds: toSafeStringList(state.cheeredPostIds, 200),
    bookmarkedPostIds: toSafeStringList(state.bookmarkedPostIds, 200),
    cheeredPeerIds: toSafeStringList(state.cheeredPeerIds, 200),
  };
}

export async function loadOrCreateUserProfile(
  uid: string,
  fallbackState: AppState,
): Promise<Partial<AppState>> {
  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data();
      return {
        uid,
        activeCourseId: (data.activeCourseId as string) || fallbackState.activeCourseId,
        completedLessonIds: Array.isArray(data.completedLessonIds)
          ? (data.completedLessonIds as string[])
          : fallbackState.completedLessonIds,
        xp: typeof data.xp === 'number' ? data.xp : fallbackState.xp,
        weeklyXp: typeof data.weeklyXp === 'number' ? data.weeklyXp : fallbackState.weeklyXp,
        xpToday: typeof data.xpToday === 'number' ? data.xpToday : fallbackState.xpToday,
        gems: typeof data.gems === 'number' ? data.gems : fallbackState.gems,
        hearts: typeof data.hearts === 'number' ? data.hearts : fallbackState.hearts,
        streak: typeof data.streak === 'number' ? data.streak : fallbackState.streak,
        streakFreezes:
          typeof data.streakFreezes === 'number' ? data.streakFreezes : fallbackState.streakFreezes,
        streakFrozen: Boolean(data.streakFrozen),
        lastStudyDate: (data.lastStudyDate as string) || fallbackState.lastStudyDate,
        lessonsToday:
          typeof data.lessonsToday === 'number' ? data.lessonsToday : fallbackState.lessonsToday,
        cheersToday:
          typeof data.cheersToday === 'number' ? data.cheersToday : fallbackState.cheersToday,
        perfectLessons:
          typeof data.perfectLessons === 'number'
            ? data.perfectLessons
            : fallbackState.perfectLessons,
        isPlus: Boolean(data.isPlus),
        plusPlan: (data.plusPlan as 'monthly' | 'annual' | '') || null,
        plusExpiresAt: (data.plusExpiresAt as string) || '',
        claimedQuestIds: Array.isArray(data.claimedQuestIds)
          ? (data.claimedQuestIds as string[])
          : [],
        cheeredPostIds: Array.isArray(data.cheeredPostIds)
          ? (data.cheeredPostIds as string[])
          : [],
        bookmarkedPostIds: Array.isArray(data.bookmarkedPostIds)
          ? (data.bookmarkedPostIds as string[])
          : [],
        cheeredPeerIds: Array.isArray(data.cheeredPeerIds)
          ? (data.cheeredPeerIds as string[])
          : [],
        profile: {
          name: (data.name as string) || fallbackState.profile.name,
          username: (data.username as string) || fallbackState.profile.username,
          email: (data.email as string) || fallbackState.profile.email,
          school: (data.school as string) || fallbackState.profile.school,
          avatarId: (data.avatarId as string) || fallbackState.profile.avatarId,
          avatarColor: (data.avatarColor as string) || fallbackState.profile.avatarColor,
          dailyGoalMin: (data.dailyGoalMin as 5 | 10 | 15) || fallbackState.profile.dailyGoalMin,
          pace: (data.pace as AppState['profile']['pace']) || fallbackState.profile.pace,
          soundEnabled:
            typeof data.soundEnabled === 'boolean'
              ? data.soundEnabled
              : fallbackState.profile.soundEnabled,
          theme: data.theme === 'dark' ? 'dark' : 'light',
        },
      };
    }

    const basePayload = buildUserDocPayload(uid, fallbackState);
    await setDoc(ref, {
      ...basePayload,
      isPlus: false,
      plusPlan: '',
      plusExpiresAt: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return {uid, isPlus: false, plusPlan: null, plusExpiresAt: ''};
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export function extractSyncableFields(uid: string, state: AppState) {
  const full = buildUserDocPayload(uid, state);
  return {
    name: full.name,
    username: full.username,
    school: full.school,
    avatarId: full.avatarId,
    avatarColor: full.avatarColor,
    dailyGoalMin: full.dailyGoalMin,
    pace: full.pace,
    soundEnabled: full.soundEnabled,
    theme: full.theme,
    activeCourseId: full.activeCourseId,
    completedLessonIds: full.completedLessonIds,
    xp: full.xp,
    weeklyXp: full.weeklyXp,
    xpToday: full.xpToday,
    gems: full.gems,
    hearts: full.hearts,
    streak: full.streak,
    streakFreezes: full.streakFreezes,
    streakFrozen: full.streakFrozen,
    lastStudyDate: full.lastStudyDate,
    lessonsToday: full.lessonsToday,
    cheersToday: full.cheersToday,
    perfectLessons: full.perfectLessons,
    claimedQuestIds: full.claimedQuestIds,
    cheeredPostIds: full.cheeredPostIds,
    bookmarkedPostIds: full.bookmarkedPostIds,
    cheeredPeerIds: full.cheeredPeerIds,
  };
}

export type SyncableUserFields = ReturnType<typeof extractSyncableFields>;

function valuesEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) return false;
    }
    return true;
  }
  return false;
}

export async function syncUserProgress(
  uid: string,
  state: AppState,
  prevSnapshot?: SyncableUserFields | null,
): Promise<{sent: boolean; nextSnapshot: SyncableUserFields}> {
  const nextSnapshot = extractSyncableFields(uid, state);
  const patch: Record<string, unknown> = {};
  const keys = Object.keys(nextSnapshot) as (keyof SyncableUserFields)[];

  for (const key of keys) {
    if (!prevSnapshot || !valuesEqual(prevSnapshot[key], nextSnapshot[key])) {
      patch[key] = nextSnapshot[key];
    }
  }

  if (Object.keys(patch).length === 0) {
    return {sent: false, nextSnapshot};
  }

  const path = `users/${uid}`;
  const ref = doc(db, 'users', uid);
  try {
    await updateDoc(ref, {
      ...patch,
      updatedAt: serverTimestamp(),
    });
    return {sent: true, nextSnapshot};
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function submitPaymentRequest(
  uid: string,
  state: AppState,
  input: {
    plan: 'monthly' | 'annual';
    method: 'telebirr' | 'cbe';
    senderName: string;
    senderAccount: string;
    screenshotDataUrl: string;
    referenceId?: string;
  },
): Promise<PaymentRequest> {
  // Hard lock: prevent sending a duplicate payment request while one is still pending review
  const existingPending = await getDocs(
    query(
      collection(db, 'paymentRequests'),
      where('userId', '==', uid),
      where('status', '==', 'pending'),
      limit(1),
    ),
  );
  if (!existingPending.empty) {
    throw new Error(
      'You already have a payment waiting for verification. Please wait until it is approved or rejected before submitting again.',
    );
  }

  const requestId = `pay_${Date.now()}_${uid.slice(0, 6)}`;
  const path = `paymentRequests/${requestId}`;
  const cleanRef = (input.referenceId ?? '').trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
  const amountEtb = PLAN_PRICES_ETB[input.plan];

  const payload = {
    requestId,
    userId: uid,
    userName: state.profile.name.trim().slice(0, 60) || 'Student',
    username: sanitizeUsername(state.profile.username),
    userEmail: state.profile.email.trim().slice(0, 120),
    plan: input.plan,
    amountEtb,
    method: input.method,
    senderName: input.senderName.trim().slice(0, 80),
    senderAccount: input.senderAccount.trim().slice(0, 40),
    referenceId: cleanRef,
    screenshotDataUrl: input.screenshotDataUrl,
    status: 'pending' as const,
    reviewNote: '',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'paymentRequests', requestId), payload);
    return payload;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchMyPaymentRequests(uid: string): Promise<PaymentRequest[]> {
  const path = 'paymentRequests';
  try {
    const q = query(
      collection(db, path),
      where('userId', '==', uid),
      limit(25),
    );
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => d.data() as PaymentRequest)
      .sort((a, b) => b.requestId.localeCompare(a.requestId));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchAllPaymentRequestsAdmin(): Promise<PaymentRequest[]> {
  const path = 'paymentRequests';
  try {
    const q = query(collection(db, path), limit(50));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => d.data() as PaymentRequest)
      .sort((a, b) => {
        if (a.status === 'pending' && b.status !== 'pending') return -1;
        if (a.status !== 'pending' && b.status === 'pending') return 1;
        return b.requestId.localeCompare(a.requestId);
      });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function reviewPaymentRequestAdmin(
  req: PaymentRequest,
  decision: 'approved' | 'rejected',
  reviewNote: string,
): Promise<void> {
  const payRef = doc(db, 'paymentRequests', req.requestId);
  const userRef = doc(db, 'users', req.userId);
  const batch = writeBatch(db);

  batch.update(payRef, {
    status: decision,
    reviewNote: reviewNote.trim().slice(0, 200),
    updatedAt: serverTimestamp(),
  });

  if (decision === 'approved') {
    const days = req.plan === 'annual' ? 365 : 30;
    const expiry = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
    batch.update(userRef, {
      isPlus: true,
      plusPlan: req.plan,
      plusExpiresAt: expiry,
      hearts: 5,
      updatedAt: serverTimestamp(),
    });
  }

  try {
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `paymentRequests/${req.requestId}`);
  }
}
