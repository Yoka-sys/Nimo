import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {GameKind} from '../data/games';
import {AppState, GradeLevel} from '../types';
import {getBotLastSeenLabel, isBotId, isBotOnline} from '../utils/botAvatars';
import {isSafeImageDataUrl} from '../utils/security';
import {getSubscriptionStatus, sanitizeUsername} from '../utils/storage';
import {db, handleFirestoreError, OperationType} from './firebase';

export interface PublicProfile {
  uid: string;
  name: string;
  username: string;
  school: string;
  avatarId: string;
  grade: GradeLevel;
  xp: number;
  streak: number;
  completedLessonsCount?: number;
  followerCount?: number;
  followingCount?: number;
  streakFrozen?: boolean;
  isPlus?: boolean;
  photoDataUrl?: string;
  bannerDataUrl?: string;
  lastActiveAtMs?: number;
}

export const ONLINE_WINDOW_MS = 5 * 60 * 1000;

export function isProfileOnline(profile: Pick<PublicProfile, 'uid' | 'lastActiveAtMs'> | null | undefined): boolean {
  if (!profile?.uid) return false;
  if (isBotId(profile.uid)) return isBotOnline(profile.uid);
  const lastMs = typeof profile.lastActiveAtMs === 'number' ? profile.lastActiveAtMs : 0;
  return lastMs > 0 && Date.now() - lastMs < ONLINE_WINDOW_MS;
}

export function formatLastSeen(profile: Pick<PublicProfile, 'uid' | 'lastActiveAtMs'> | null | undefined): string {
  if (!profile?.uid) return 'Offline';
  if (isBotId(profile.uid)) return getBotLastSeenLabel(profile.uid);
  const lastMs = typeof profile.lastActiveAtMs === 'number' ? profile.lastActiveAtMs : 0;
  if (lastMs <= 0) return 'Offline';
  const diffMs = Date.now() - lastMs;
  if (diffMs < ONLINE_WINDOW_MS) return 'Online';
  const mins = Math.max(1, Math.floor(diffMs / 60000));
  if (mins < 60) return `Active ${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `Active ${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `Active ${days}d ago`;
}

export function formatUnreadBadge(count: number): string {
  if (count <= 0) return '';
  if (count > 3) return '+3';
  return String(count);
}

export interface StudyGroup {
  groupId: string;
  name: string;
  description: string;
  grade: GradeLevel;
  subject: string;
  isPrivate: boolean;
  inviteCode: string;
  ownerId: string;
  memberIds: string[];
  memberCount: number;
}

export interface ConversationMeta {
  convId: string;
  participantIds: string[];
  lastMessage: string;
  lastSenderId: string;
}

export interface ChatMessage {
  messageId: string;
  senderId: string;
  senderName: string;
  senderUsername: string;
  senderAvatarId: string;
  type: 'text' | 'tip' | 'game_challenge' | 'game_score';
  text: string;
  gameKind: '' | GameKind;
  gameGrade: GradeLevel;
  gameSubject: string;
  gameScore: number;
  createdAt?: {toMillis?: () => number} | unknown;
  createdAtMs?: number;
}

export interface ReadReceipt {
  userId: string;
  lastReadAtMs: number;
  updatedAt?: unknown;
}

export function getGradeFromCourseId(courseId: string): GradeLevel {
  if (courseId.startsWith('g10')) return 10;
  if (courseId.startsWith('g11')) return 11;
  if (courseId.startsWith('g12')) return 12;
  return 9;
}

export function makeConvId(uidA: string, uidB: string): string {
  return [uidA, uidB].sort().join('_');
}

function generateInviteCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'NIM-';
  for (let i = 0; i < 4; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export async function isUsernameAvailable(rawUsername: string, myUid: string | null): Promise<boolean> {
  const clean = sanitizeUsername(rawUsername).toLowerCase();
  if (clean.length < 3 || clean.length > 24 || !/^[a-z0-9_]+$/.test(clean)) return false;
  try {
    const snap = await getDoc(doc(db, 'usernames', clean));
    if (snap.exists() && String(snap.data().uid) !== myUid) {
      return false;
    }
  } catch {
    // Continue to publicProfiles check below
  }
  try {
    const pSnap = await getDocs(
      query(collection(db, 'publicProfiles'), where('username', '==', clean), limit(5)),
    );
    const takenByOther = pSnap.docs.some((d) => String(d.data().uid || d.id) !== myUid);
    if (takenByOther) return false;
  } catch {
    // Ignore read failure if offline
  }
  return true;
}

export async function claimUniqueUsername(
  uid: string,
  oldUsername: string | null,
  rawNewUsername: string,
): Promise<string> {
  const cleanNew = sanitizeUsername(rawNewUsername).toLowerCase();
  if (cleanNew.length < 3 || cleanNew.length > 24 || !/^[a-z0-9_]+$/.test(cleanNew)) {
    throw new Error('Username must be 3–24 characters using only letters, numbers, or _');
  }
  const cleanOld = oldUsername ? sanitizeUsername(oldUsername).toLowerCase() : '';

  // Check legacy publicProfiles docs that might predate usernames/ reservations
  try {
    const pSnap = await getDocs(
      query(collection(db, 'publicProfiles'), where('username', '==', cleanNew), limit(5)),
    );
    const takenByOther = pSnap.docs.some((d) => String(d.data().uid || d.id) !== uid);
    if (takenByOther) {
      throw new Error(
        `This username (@${cleanNew}) already exists — please change your username and pick a unique one.`,
      );
    }
  } catch (err) {
    if (err instanceof Error && err.message.includes('already exists')) {
      throw err;
    }
  }

  // Atomic transaction guarantees no two users can claim the same username at the same moment
  const newRef = doc(db, 'usernames', cleanNew);
  const oldRef = cleanOld && cleanOld !== cleanNew ? doc(db, 'usernames', cleanOld) : null;

  await runTransaction(db, async (tx) => {
    const existing = await tx.get(newRef);
    if (existing.exists() && String(existing.data().uid) !== uid) {
      throw new Error(
        `This username (@${cleanNew}) already exists — please change your username and pick a unique one.`,
      );
    }
    const oldSnap = oldRef ? await tx.get(oldRef) : null;

    if (!existing.exists()) {
      tx.set(newRef, {
        uid,
        username: cleanNew,
        updatedAt: serverTimestamp(),
      });
    }
    if (oldRef && oldSnap && oldSnap.exists() && String(oldSnap.data().uid) === uid) {
      tx.delete(oldRef);
    }
  });

  return cleanNew;
}

const GENERIC_DEFAULT_USERNAMES = new Set([
  '',
  'abel',
  'abel_g11',
  'abel_student',
  'student',
  'student_et',
  'nimo_student',
  'user',
]);

export async function ensureUniqueUsernameForUser(
  uid: string,
  currentUsername: string,
  displayName?: string,
  email?: string,
): Promise<{username: string; changed: boolean}> {
  const cleanCurrent = sanitizeUsername(currentUsername || '').toLowerCase();
  const isGeneric = GENERIC_DEFAULT_USERNAMES.has(cleanCurrent);

  // Build a personal readable base when migrating generic defaults or collisions
  const emailPrefix = email ? email.split('@')[0] : '';
  const preferredRaw = (isGeneric ? displayName || emailPrefix : cleanCurrent) || `nimo_${uid.slice(0, 5)}`;
  const base = sanitizeUsername(preferredRaw)
    .toLowerCase()
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '')
    .slice(0, 17);
  const safeBase = base.length >= 3 ? base : `nimo_${uid.slice(0, 4).toLowerCase()}`;

  // If current username is non-generic and valid, check if it's already uniquely ours
  if (!isGeneric && cleanCurrent.length >= 3) {
    const ok = await isUsernameAvailable(cleanCurrent, uid);
    if (ok) {
      try {
        const claimed = await claimUniqueUsername(uid, cleanCurrent, cleanCurrent);
        return {username: claimed, changed: claimed !== cleanCurrent};
      } catch {
        // Fall through to generate a unique alternative
      }
    }
  }

  // Try readable base first, then deterministic UID-derived suffixes, then random digits
  const uidTag = uid.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 4) || '101';
  const candidates = [
    safeBase,
    `${safeBase}_${uidTag}`,
    `${safeBase}_${uidTag.slice(0, 2)}${Math.floor(10 + Math.random() * 89)}`,
    `${safeBase}_${Math.floor(1000 + Math.random() * 8999)}`,
  ];

  for (const cand of candidates) {
    const normalized = sanitizeUsername(cand).toLowerCase().slice(0, 24);
    if (normalized.length < 3 || GENERIC_DEFAULT_USERNAMES.has(normalized)) continue;
    const free = await isUsernameAvailable(normalized, uid);
    if (!free) continue;
    try {
      const claimed = await claimUniqueUsername(uid, cleanCurrent || null, normalized);
      return {username: claimed, changed: claimed !== cleanCurrent};
    } catch {
      // Try next candidate if a race occurred
    }
  }

  const fallback = `nimo_${uid.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 8)}`;
  return {username: fallback, changed: fallback !== cleanCurrent};
}

export async function lookupUserByUsername(rawUsername: string): Promise<PublicProfile | null> {
  const clean = rawUsername.trim().replace(/^@+/, '').toLowerCase();
  if (!/^[a-z0-9_]{3,24}$/.test(clean)) return null;
  try {
    const mapSnap = await getDoc(doc(db, 'usernames', clean));
    if (mapSnap.exists()) {
      const uid = String(mapSnap.data().uid);
      const profSnap = await getDoc(doc(db, 'publicProfiles', uid));
      if (profSnap.exists()) return profSnap.data() as PublicProfile;
    }
  } catch {
    // Fallback to scanning discoverable public profiles below
  }
  try {
    const snap = await getDocs(
      query(collection(db, 'publicProfiles'), where('username', '==', clean), limit(1)),
    );
    if (!snap.empty) return snap.docs[0].data() as PublicProfile;
  } catch {
    // Ignore fallback query issues
  }
  return null;
}

export async function publishPublicProfile(
  uid: string,
  state: AppState,
  counts?: {followerCount?: number; followingCount?: number},
  media?: {photoDataUrl?: string | null; bannerDataUrl?: string | null},
): Promise<void> {
  const path = `publicProfiles/${uid}`;
  try {
    const payload: Record<string, unknown> = {
      uid,
      name: state.profile.name.trim().slice(0, 60) || 'Student',
      username: sanitizeUsername(state.profile.username),
      school: state.profile.school.trim().slice(0, 80),
      avatarId: state.profile.avatarId || 'owl',
      grade: getGradeFromCourseId(state.activeCourseId),
      xp: Math.max(0, Math.min(10000000, Math.round(state.xp))),
      streak: Math.max(0, Math.min(100000, Math.round(state.streak))),
      completedLessonsCount: Math.max(0, Math.min(50000, state.completedLessonIds.length)),
      streakFrozen: Boolean(state.streakFrozen),
      isPlus: getSubscriptionStatus(state.isPlus, state.plusExpiresAt).active,
      lastActiveAtMs: Date.now(),
      updatedAt: serverTimestamp(),
    };
    if (typeof counts?.followerCount === 'number') {
      payload.followerCount = Math.max(0, counts.followerCount);
    }
    if (typeof counts?.followingCount === 'number') {
      payload.followingCount = Math.max(0, counts.followingCount);
    }
    if (media) {
      if (media.photoDataUrl === null) {
        payload.photoDataUrl = '';
      } else if (
        typeof media.photoDataUrl === 'string' &&
        media.photoDataUrl.length <= 120000 &&
        (media.photoDataUrl === '' || isSafeImageDataUrl(media.photoDataUrl))
      ) {
        payload.photoDataUrl = media.photoDataUrl;
      }
      if (media.bannerDataUrl === null) {
        payload.bannerDataUrl = '';
      } else if (
        typeof media.bannerDataUrl === 'string' &&
        media.bannerDataUrl.length <= 220000 &&
        (media.bannerDataUrl === '' || isSafeImageDataUrl(media.bannerDataUrl))
      ) {
        payload.bannerDataUrl = media.bannerDataUrl;
      }
    }
    await setDoc(doc(db, 'publicProfiles', uid), payload, {merge: true});
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function heartbeatPresence(uid: string): Promise<void> {
  if (!uid) return;
  try {
    await updateDoc(doc(db, 'publicProfiles', uid), {
      lastActiveAtMs: Date.now(),
      updatedAt: serverTimestamp(),
    });
  } catch {
    // Non-blocking heartbeat (profile might not be published yet or user offline)
  }
}

export async function countUnreadMessagesForConv(
  convId: string,
  myUid: string,
): Promise<number> {
  if (!convId || !myUid) return 0;
  try {
    const receiptSnap = await getDoc(doc(db, `conversations/${convId}/receipts`, myUid));
    const lastReadMs = receiptSnap.exists()
      ? Number((receiptSnap.data() as ReadReceipt).lastReadAtMs || 0)
      : 0;
    const msgSnap = await getDocs(
      query(
        collection(db, `conversations/${convId}/messages`),
        orderBy('createdAt', 'desc'),
        limit(4),
      ),
    );
    let unread = 0;
    for (const d of msgSnap.docs) {
      const m = d.data() as ChatMessage;
      if (m.senderId === myUid) break;
      const ms = getMessageTimeMs(m);
      if (ms > lastReadMs) unread += 1;
      else break;
    }
    return unread;
  } catch {
    return 0;
  }
}

export async function fetchDiscoverableStudents(): Promise<PublicProfile[]> {
  try {
    const q = query(collection(db, 'publicProfiles'), limit(40));
    const snap = await getDocs(q);
    return snap.docs
      .map((d) => d.data() as PublicProfile)
      .sort((a, b) => b.xp - a.xp);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'publicProfiles');
  }
}

export async function fetchMyFollows(uid: string): Promise<{
  followingIds: string[];
  followerIds: string[];
}> {
  return fetchUserFollowLists(uid);
}

export async function fetchUserFollowLists(targetUid: string): Promise<{
  followingIds: string[];
  followerIds: string[];
}> {
  try {
    const [outSnap, inSnap] = await Promise.all([
      getDocs(query(collection(db, 'follows'), where('followerId', '==', targetUid), limit(150))),
      getDocs(query(collection(db, 'follows'), where('followingId', '==', targetUid), limit(150))),
    ]);
    return {
      followingIds: outSnap.docs.map((d) => String(d.data().followingId)),
      followerIds: inSnap.docs.map((d) => String(d.data().followerId)),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'follows');
  }
}

export async function followUser(myUid: string, targetUid: string): Promise<void> {
  const followId = `${myUid}_${targetUid}`;
  try {
    await setDoc(doc(db, 'follows', followId), {
      followId,
      followerId: myUid,
      followingId: targetUid,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `follows/${followId}`);
  }
}

export async function unfollowUser(myUid: string, targetUid: string): Promise<void> {
  const followId = `${myUid}_${targetUid}`;
  try {
    await deleteDoc(doc(db, 'follows', followId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `follows/${followId}`);
  }
}

export async function fetchStudyGroups(uid: string): Promise<StudyGroup[]> {
  try {
    const [pubSnap, mySnap] = await Promise.all([
      getDocs(query(collection(db, 'studyGroups'), where('isPrivate', '==', false), limit(30))),
      getDocs(query(collection(db, 'studyGroups'), where('memberIds', 'array-contains', uid), limit(30))),
    ]);
    const map = new Map<string, StudyGroup>();
    for (const d of [...mySnap.docs, ...pubSnap.docs]) {
      map.set(d.id, d.data() as StudyGroup);
    }
    return Array.from(map.values()).sort((a, b) => b.memberCount - a.memberCount);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'studyGroups');
  }
}

export async function createStudyGroup(
  ownerUid: string,
  input: {
    name: string;
    description: string;
    grade: GradeLevel;
    subject: string;
    isPrivate: boolean;
  },
): Promise<StudyGroup> {
  const groupId = `grp_${Date.now()}_${ownerUid.slice(0, 5)}`;
  const inviteCode = input.isPrivate ? generateInviteCode() : '';
  const payload = {
    groupId,
    name: input.name.trim().slice(0, 60),
    description: input.description.trim().slice(0, 200),
    grade: input.grade,
    subject: input.subject.trim().slice(0, 40) || 'All Subjects',
    isPrivate: input.isPrivate,
    inviteCode,
    ownerId: ownerUid,
    memberIds: [ownerUid],
    memberCount: 1,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    const batch = writeBatch(db);
    batch.set(doc(db, 'studyGroups', groupId), payload);
    if (input.isPrivate && inviteCode) {
      batch.set(doc(db, 'groupInvites', inviteCode), {
        inviteCode,
        groupId,
        name: payload.name,
        grade: payload.grade,
        subject: payload.subject,
        ownerId: ownerUid,
        createdAt: serverTimestamp(),
      });
    }
    await batch.commit();
    return {...payload, createdAt: undefined, updatedAt: undefined} as StudyGroup;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `studyGroups/${groupId}`);
  }
}

export async function joinGroupById(group: StudyGroup, uid: string): Promise<StudyGroup> {
  return addMemberToGroup(group, uid);
}

export async function addMemberToGroup(group: StudyGroup, targetUid: string): Promise<StudyGroup> {
  if (group.memberIds.includes(targetUid)) return group;
  if (group.memberIds.length >= 50) {
    throw new Error('This group already has the maximum of 50 members.');
  }
  const nextMembers = [...group.memberIds, targetUid];
  try {
    await updateDoc(doc(db, 'studyGroups', group.groupId), {
      memberIds: nextMembers,
      memberCount: nextMembers.length,
      updatedAt: serverTimestamp(),
    });
    return {...group, memberIds: nextMembers, memberCount: nextMembers.length};
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `studyGroups/${group.groupId}`);
  }
}

export async function joinPrivateGroupByCode(
  rawCode: string,
  uid: string,
): Promise<StudyGroup> {
  const code = rawCode.trim().toUpperCase();
  if (!/^[A-Z0-9-]{4,16}$/.test(code)) {
    throw new Error('Please enter a valid invite code like NIM-4829.');
  }
  const inviteSnap = await getDoc(doc(db, 'groupInvites', code));
  if (!inviteSnap.exists()) {
    throw new Error('No private study group matched that invite code.');
  }
  const groupId = String(inviteSnap.data().groupId);
  const grpSnap = await getDoc(doc(db, 'studyGroups', groupId));
  if (!grpSnap.exists()) {
    throw new Error('That study group could not be found.');
  }
  const grp = grpSnap.data() as StudyGroup;
  return joinGroupById(grp, uid);
}

export async function leaveStudyGroup(group: StudyGroup, uid: string): Promise<void> {
  if (group.ownerId === uid || !group.memberIds.includes(uid)) return;
  const nextMembers = group.memberIds.filter((m) => m !== uid);
  try {
    await updateDoc(doc(db, 'studyGroups', group.groupId), {
      memberIds: nextMembers,
      memberCount: nextMembers.length,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `studyGroups/${group.groupId}`);
  }
}

export async function ensureConversation(myUid: string, peerUid: string): Promise<string> {
  const convId = makeConvId(myUid, peerUid);
  const ref = doc(db, 'conversations', convId);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        convId,
        participantIds: [myUid, peerUid].sort(),
        lastMessage: '',
        lastSenderId: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return convId;
  } catch (error) {
    // If another write raced or rules allow create-only, try creating cleanly
    try {
      await setDoc(ref, {
        convId,
        participantIds: [myUid, peerUid].sort(),
        lastMessage: '',
        lastSenderId: '',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      return convId;
    } catch {
      handleFirestoreError(error, OperationType.WRITE, `conversations/${convId}`);
    }
  }
}

export async function fetchMyConversations(uid: string): Promise<ConversationMeta[]> {
  try {
    const q = query(
      collection(db, 'conversations'),
      where('participantIds', 'array-contains', uid),
      limit(30),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as ConversationMeta);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'conversations');
  }
}

export function subscribeUserConversations(
  uid: string,
  onConversations: (convs: ConversationMeta[]) => void,
): () => void {
  const q = query(
    collection(db, 'conversations'),
    where('participantIds', 'array-contains', uid),
    limit(30),
  );
  return onSnapshot(
    q,
    (snap) => {
      onConversations(snap.docs.map((d) => d.data() as ConversationMeta));
    },
    (err) => {
      console.error('Conversation listener error:', err);
    },
  );
}

export function subscribeMessages(
  kind: 'group' | 'dm',
  roomId: string,
  onMessages: (msgs: ChatMessage[]) => void,
  onError?: (msg: string) => void,
): () => void {
  const colPath =
    kind === 'group' ? `groupMessages/${roomId}/messages` : `conversations/${roomId}/messages`;
  const q = query(
    collection(db, colPath),
    orderBy('createdAt', 'desc'),
    limit(50),
  );
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs
        .map((d) => d.data() as ChatMessage)
        .reverse();
      onMessages(items);
    },
    (err) => {
      console.error('Chat listen error:', err);
      onError?.('Could not load messages right now. Please check your connection and try again.');
    },
  );
}

export async function sendChatMessage(
  kind: 'group' | 'dm',
  roomId: string,
  uid: string,
  state: AppState,
  input: {
    type: ChatMessage['type'];
    text: string;
    gameKind?: '' | GameKind;
    gameGrade?: GradeLevel;
    gameSubject?: string;
    gameScore?: number;
  },
): Promise<void> {
  const messageId = `msg_${Date.now()}_${uid.slice(0, 5)}`;
  const colPath =
    kind === 'group' ? `groupMessages/${roomId}/messages` : `conversations/${roomId}/messages`;

  const payload = {
    messageId,
    senderId: uid,
    senderName: state.profile.name.trim().slice(0, 60) || 'Student',
    senderUsername: sanitizeUsername(state.profile.username),
    senderAvatarId: state.profile.avatarId || 'owl',
    type: input.type,
    text: input.text.trim().slice(0, 600),
    gameKind: input.gameKind ?? '',
    gameGrade: input.gameGrade ?? getGradeFromCourseId(state.activeCourseId),
    gameSubject: (input.gameSubject ?? '').slice(0, 40),
    gameScore: Math.max(0, Math.min(10000, Math.round(input.gameScore ?? 0))),
    createdAtMs: Date.now(),
    createdAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, colPath, messageId), payload);
    if (kind === 'dm') {
      await updateDoc(doc(db, 'conversations', roomId), {
        lastMessage: payload.text.slice(0, 240),
        lastSenderId: uid,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${colPath}/${messageId}`);
  }
}

export function getMessageTimeMs(msg: ChatMessage): number {
  if (typeof msg.createdAtMs === 'number' && msg.createdAtMs > 0) {
    return msg.createdAtMs;
  }
  const ts = msg.createdAt as {toMillis?: () => number} | undefined;
  if (ts && typeof ts.toMillis === 'function') {
    return ts.toMillis();
  }
  const m = msg.messageId.match(/^msg_(\d+)_/);
  return m ? Number(m[1]) : 0;
}

export async function markRoomRead(
  kind: 'dm' | 'group',
  roomId: string,
  uid: string,
  lastReadAtMs: number = Date.now(),
): Promise<void> {
  if (!roomId || !uid) return;
  const colPath =
    kind === 'group' ? `groupMessages/${roomId}/receipts` : `conversations/${roomId}/receipts`;
  try {
    await setDoc(doc(db, colPath, uid), {
      userId: uid,
      lastReadAtMs: Math.max(0, Math.round(lastReadAtMs)),
      updatedAt: serverTimestamp(),
    });
  } catch {
    // Non-blocking receipt update (don't crash chat view if offline)
  }
}

export function subscribeRoomReceipts(
  kind: 'dm' | 'group',
  roomId: string,
  onReceipts: (receipts: Record<string, ReadReceipt>) => void,
): () => void {
  const colPath =
    kind === 'group' ? `groupMessages/${roomId}/receipts` : `conversations/${roomId}/receipts`;
  const q = query(collection(db, colPath), limit(50));
  return onSnapshot(
    q,
    (snap) => {
      const map: Record<string, ReadReceipt> = {};
      for (const d of snap.docs) {
        const data = d.data() as ReadReceipt;
        if (data?.userId) {
          map[data.userId] = data;
        }
      }
      onReceipts(map);
    },
    () => {
      // Non-blocking receipt listener
    },
  );
}

export function subscribeLatestGroupMessage(
  groupId: string,
  onLatest: (msg: ChatMessage | null) => void,
): () => void {
  const q = query(
    collection(db, `groupMessages/${groupId}/messages`),
    orderBy('createdAt', 'desc'),
    limit(1),
  );
  return onSnapshot(
    q,
    (snap) => {
      onLatest(snap.empty ? null : (snap.docs[0].data() as ChatMessage));
    },
    () => {
      // Ignore permission/offline noise on background notification listener
    },
  );
}
