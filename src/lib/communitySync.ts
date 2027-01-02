import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {AppState, Course, ExamSet, FeedPost, GradeLevel} from '../types';
import {checkClientRateLimit, isSafeImageDataUrl} from '../utils/security';
import {sanitizeUsername} from '../utils/storage';
import {db, handleFirestoreError, OperationType} from './firebase';
import {getGradeFromCourseId} from './socialSync';

export interface LiveFeedPostDoc {
  postId: string;
  authorId: string;
  author: string;
  handle: string;
  school: string;
  grade: GradeLevel;
  avatarId: string;
  category: 'tip' | 'flashcard' | 'milestone' | 'news';
  subjectTag: string;
  title: string;
  content: string;
  flashcardBack: string;
  imageDataUrl?: string;
  cheers: number;
  createdAt?: {toMillis?: () => number};
  updatedAt?: {toMillis?: () => number};
}

export interface FeedComment {
  commentId: string;
  postId: string;
  authorId: string;
  authorName: string;
  authorUsername: string;
  authorAvatarId: string;
  text: string;
  createdAt?: {toMillis?: () => number};
}

export interface GroupNote {
  noteId: string;
  groupId: string;
  authorId: string;
  authorName: string;
  authorUsername: string;
  title: string;
  body: string;
  createdAt?: unknown;
}

export function mapLiveDocToFeedPost(docData: LiveFeedPostDoc): FeedPost & {
  authorId: string;
  avatarId: string;
  isLive: boolean;
} {
  const millis = docData.createdAt?.toMillis?.();
  let timeAgo = 'Just now';
  if (millis) {
    const diffMin = Math.max(0, Math.floor((Date.now() - millis) / 60000));
    if (diffMin < 1) timeAgo = 'Just now';
    else if (diffMin < 60) timeAgo = `${diffMin}m ago`;
    else if (diffMin < 1440) timeAgo = `${Math.floor(diffMin / 60)}h ago`;
    else timeAgo = `${Math.floor(diffMin / 1440)}d ago`;
  }
  const initials = docData.author
    .split(' ')
    .map((s) => s[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return {
    id: docData.postId,
    authorId: docData.authorId,
    author: docData.author,
    handle: docData.handle,
    school: docData.school,
    grade: docData.grade,
    avatarId: docData.avatarId,
    avatarColor: '#1CB0F6',
    avatarInitials: initials || 'ST',
    timeAgo,
    category: docData.category as FeedPost['category'],
    subjectTag: docData.subjectTag,
    title: docData.title || undefined,
    content: docData.content,
    flashcardBack: docData.flashcardBack || undefined,
    imageDataUrl: isSafeImageDataUrl(docData.imageDataUrl) ? docData.imageDataUrl : undefined,
    cheers: docData.cheers,
    isLive: true,
  };
}

export async function fetchLiveFeedPosts(): Promise<
  (FeedPost & {authorId: string; avatarId: string; isLive: boolean})[]
> {
  try {
    const q = query(
      collection(db, 'feedPosts'),
      orderBy('createdAt', 'desc'),
      limit(40),
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => mapLiveDocToFeedPost(d.data() as LiveFeedPostDoc));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'feedPosts');
  }
}

export async function createLiveFeedPost(
  uid: string,
  state: AppState,
  draft: {
    category: 'tip' | 'flashcard' | 'milestone' | 'news';
    subjectTag: string;
    title: string;
    content: string;
    flashcardBack?: string;
    imageDataUrl?: string;
    grade?: GradeLevel;
  },
): Promise<FeedPost & {authorId: string; avatarId: string; isLive: boolean}> {
  if (!checkClientRateLimit(`feed_post_${uid}`, 8, 60_000)) {
    throw new Error('You are posting a bit too fast. Please wait a few seconds.');
  }
  const safeImage =
    draft.imageDataUrl && isSafeImageDataUrl(draft.imageDataUrl) ? draft.imageDataUrl : '';
  const postId = `post_${Date.now()}_${uid.slice(0, 5)}`;
  const payload = {
    postId,
    authorId: uid,
    author: state.profile.name.trim().slice(0, 60) || 'Student',
    handle: `@${sanitizeUsername(state.profile.username)}`.slice(0, 30),
    school: state.profile.school.trim().slice(0, 80),
    grade: draft.grade ?? getGradeFromCourseId(state.activeCourseId),
    avatarId: state.profile.avatarId || 'owl',
    category: draft.category,
    subjectTag: draft.subjectTag.trim().slice(0, 40) || 'Study Tip',
    title: draft.title.trim().slice(0, 100),
    content: draft.content.trim().slice(0, 600),
    flashcardBack: (draft.flashcardBack ?? '').trim().slice(0, 400),
    imageDataUrl: safeImage,
    cheers: 0,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'feedPosts', postId), payload);
    return mapLiveDocToFeedPost({...payload, createdAt: undefined, updatedAt: undefined});
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `feedPosts/${postId}`);
  }
}

export function subscribeLatestFeedPost(
  onLatest: (post: (FeedPost & {authorId: string; avatarId: string; isLive: boolean}) | null) => void,
): () => void {
  const q = query(
    collection(db, 'feedPosts'),
    orderBy('createdAt', 'desc'),
    limit(1),
  );
  return onSnapshot(
    q,
    (snap) => {
      onLatest(
        snap.empty ? null : mapLiveDocToFeedPost(snap.docs[0].data() as LiveFeedPostDoc),
      );
    },
    () => {
      // Non-blocking background alert listener
    },
  );
}

export async function toggleLiveFeedCheer(
  postId: string,
  currentCheers: number,
  increment: boolean,
): Promise<void> {
  const nextCheers = Math.max(0, currentCheers + (increment ? 1 : -1));
  try {
    await updateDoc(doc(db, 'feedPosts', postId), {
      cheers: nextCheers,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `feedPosts/${postId}`);
  }
}

export async function deleteLiveFeedPost(postId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'feedPosts', postId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `feedPosts/${postId}`);
  }
}

// ==================== FEED POST COMMENTS ====================

export function subscribeFeedComments(
  postId: string,
  onComments: (comments: FeedComment[]) => void,
): () => void {
  const q = query(
    collection(db, `feedPosts/${postId}/comments`),
    orderBy('createdAt', 'asc'),
    limit(60),
  );
  return onSnapshot(
    q,
    (snap) => {
      onComments(snap.docs.map((d) => d.data() as FeedComment));
    },
    (err) => {
      console.error('Comments listen error:', err);
    },
  );
}

export async function addFeedComment(
  postId: string,
  uid: string,
  state: AppState,
  text: string,
): Promise<void> {
  const cleanText = text.trim().slice(0, 400);
  if (!cleanText) return;
  if (!checkClientRateLimit(`feed_comment_${uid}`, 12, 60_000)) {
    throw new Error('Slow down a little before posting another comment.');
  }
  const commentId = `cmt_${Date.now()}_${uid.slice(0, 5)}`;
  const payload = {
    commentId,
    postId,
    authorId: uid,
    authorName: state.profile.name.trim().slice(0, 60) || 'Student',
    authorUsername: sanitizeUsername(state.profile.username),
    authorAvatarId: state.profile.avatarId || 'owl',
    text: cleanText,
    createdAt: serverTimestamp(),
  };
  try {
    await setDoc(doc(db, `feedPosts/${postId}/comments`, commentId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `feedPosts/${postId}/comments/${commentId}`);
  }
}

export async function deleteFeedComment(postId: string, commentId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, `feedPosts/${postId}/comments`, commentId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `feedPosts/${postId}/comments/${commentId}`);
  }
}

// ==================== STUDY GROUP PINNED NOTES ====================

export function subscribeGroupNotes(
  groupId: string,
  onNotes: (notes: GroupNote[]) => void,
): () => void {
  const q = query(
    collection(db, `studyGroups/${groupId}/notes`),
    orderBy('createdAt', 'desc'),
    limit(25),
  );
  return onSnapshot(
    q,
    (snap) => {
      onNotes(snap.docs.map((d) => d.data() as GroupNote));
    },
    (err) => {
      console.error('Group notes listen error:', err);
    },
  );
}

export async function createGroupNote(
  groupId: string,
  uid: string,
  state: AppState,
  input: {title: string; body: string},
): Promise<void> {
  const noteId = `note_${Date.now()}_${uid.slice(0, 5)}`;
  const payload = {
    noteId,
    groupId,
    authorId: uid,
    authorName: state.profile.name.trim().slice(0, 60) || 'Student',
    authorUsername: sanitizeUsername(state.profile.username),
    title: input.title.trim().slice(0, 80),
    body: input.body.trim().slice(0, 800),
    createdAt: serverTimestamp(),
  };
  try {
    await setDoc(doc(db, `studyGroups/${groupId}/notes`, noteId), payload);
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.CREATE,
      `studyGroups/${groupId}/notes/${noteId}`,
    );
  }
}

export async function deleteGroupNote(groupId: string, noteId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, `studyGroups/${groupId}/notes`, noteId));
  } catch (error) {
    handleFirestoreError(
      error,
      OperationType.DELETE,
      `studyGroups/${groupId}/notes/${noteId}`,
    );
  }
}

// ==================== OWNER-ONLY STUDIO (COURSES & EXAMS) ====================

export async function fetchCustomCourses(): Promise<Course[]> {
  try {
    const snap = await getDocs(query(collection(db, 'customCourses'), limit(50)));
    const parsed: Course[] = [];
    for (const d of snap.docs) {
      try {
        const raw = String(d.data().payloadJson ?? '');
        const obj = JSON.parse(raw) as Course;
        if (obj && obj.id && Array.isArray(obj.units)) {
          parsed.push(obj);
        }
      } catch {
        // Skip malformed custom course doc safely
      }
    }
    return parsed;
  } catch {
    return [];
  }
}

export async function saveCustomCourse(ownerUid: string, course: Course): Promise<void> {
  const cleanId = course.id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 60);
  const payloadJson = JSON.stringify({...course, id: cleanId});
  if (new TextEncoder().encode(payloadJson).length > 395000) {
    throw new Error('Course JSON is too large (max ~395 KB). Split it into smaller courses.');
  }
  try {
    await setDoc(doc(db, 'customCourses', cleanId), {
      courseId: cleanId,
      payloadJson,
      ownerId: ownerUid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `customCourses/${cleanId}`);
  }
}

export async function deleteCustomCourse(courseId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'customCourses', courseId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `customCourses/${courseId}`);
  }
}

export async function fetchCustomExams(): Promise<ExamSet[]> {
  try {
    const snap = await getDocs(query(collection(db, 'customExams'), limit(60)));
    const parsed: ExamSet[] = [];
    for (const d of snap.docs) {
      try {
        const raw = String(d.data().payloadJson ?? '');
        const obj = JSON.parse(raw) as ExamSet;
        if (obj && obj.id && Array.isArray(obj.questions)) {
          parsed.push(obj);
        }
      } catch {
        // Skip malformed custom exam doc safely
      }
    }
    return parsed;
  } catch {
    return [];
  }
}

export async function saveCustomExam(ownerUid: string, exam: ExamSet): Promise<void> {
  const cleanId = exam.id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 60);
  const payloadJson = JSON.stringify({...exam, id: cleanId});
  if (new TextEncoder().encode(payloadJson).length > 395000) {
    throw new Error('Exam JSON is too large (max ~395 KB).');
  }
  try {
    await setDoc(doc(db, 'customExams', cleanId), {
      examId: cleanId,
      payloadJson,
      ownerId: ownerUid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `customExams/${cleanId}`);
  }
}

export async function deleteCustomExam(examId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'customExams', examId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `customExams/${examId}`);
  }
}

// ==================== SOCIAL UNREAD TRACKER (LOCAL) ====================

const SEEN_KEY_PREFIX = 'kippy_social_seen_';

export interface SocialSeenState {
  followersCount: number;
  dmsSeenAt: number;
  feedsSeenCount: number;
}

export function loadSocialSeen(uid: string | null): SocialSeenState {
  if (!uid) return {followersCount: 0, dmsSeenAt: 0, feedsSeenCount: 0};
  try {
    const raw = window.localStorage.getItem(`${SEEN_KEY_PREFIX}${uid}`);
    if (!raw) return {followersCount: 0, dmsSeenAt: 0, feedsSeenCount: 0};
    const parsed = JSON.parse(raw) as Partial<SocialSeenState>;
    return {
      followersCount: Number(parsed.followersCount ?? 0),
      dmsSeenAt: Number(parsed.dmsSeenAt ?? 0),
      feedsSeenCount: Number(parsed.feedsSeenCount ?? 0),
    };
  } catch {
    return {followersCount: 0, dmsSeenAt: 0, feedsSeenCount: 0};
  }
}

export function saveSocialSeen(uid: string | null, patch: Partial<SocialSeenState>): void {
  if (!uid) return;
  try {
    const next = {...loadSocialSeen(uid), ...patch};
    window.localStorage.setItem(`${SEEN_KEY_PREFIX}${uid}`, JSON.stringify(next));
  } catch {
    // Ignore storage errors
  }
}
