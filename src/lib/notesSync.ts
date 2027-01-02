import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {AppState} from '../types';
import {
  checkClientRateLimit,
  isSafeAttachmentDataUrl,
  isSafeImageDataUrl,
  sanitizeFilename,
} from '../utils/security';
import {sanitizeUsername} from '../utils/storage';
import {db, handleFirestoreError, OperationType} from './firebase';

export interface StudyNoteDoc {
  noteId: string;
  visibility: 'public' | 'private';
  authorId: string;
  authorName: string;
  authorUsername: string;
  authorAvatarId: string;
  folderName: string;
  subject: string;
  title: string;
  body: string;
  imageDataUrl?: string;
  attachmentName?: string;
  attachmentMime?: string;
  attachmentSize?: number;
  attachmentDataUrl?: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface SaveStudyNoteInput {
  noteId?: string;
  visibility: 'public' | 'private';
  folderName: string;
  subject: string;
  title: string;
  body: string;
  imageDataUrl?: string;
  attachmentName?: string;
  attachmentMime?: string;
  attachmentSize?: number;
  attachmentDataUrl?: string;
}

function normalizeNotePayload(
  noteId: string,
  uid: string,
  state: AppState,
  input: SaveStudyNoteInput,
): StudyNoteDoc {
  const now = Date.now();
  const safeImage =
    input.imageDataUrl && isSafeImageDataUrl(input.imageDataUrl) ? input.imageDataUrl : '';
  const hasValidFile =
    input.attachmentDataUrl && isSafeAttachmentDataUrl(input.attachmentDataUrl);

  return {
    noteId,
    visibility: input.visibility,
    authorId: uid,
    authorName: state.profile.name.trim().slice(0, 60) || 'Student',
    authorUsername: sanitizeUsername(state.profile.username),
    authorAvatarId: state.profile.avatarId || 'owl',
    folderName: input.folderName.trim().slice(0, 48) || 'General Notes',
    subject: input.subject.trim().slice(0, 36) || 'General',
    title: input.title.trim().slice(0, 90),
    body: input.body.trim().slice(0, 6000),
    imageDataUrl: safeImage,
    attachmentName: hasValidFile ? sanitizeFilename(input.attachmentName || 'study-file') : '',
    attachmentMime: hasValidFile ? (input.attachmentMime || '').slice(0, 100) : '',
    attachmentSize: hasValidFile ? Math.max(0, Math.min(600_000, Math.round(input.attachmentSize || 0))) : 0,
    attachmentDataUrl: hasValidFile ? input.attachmentDataUrl : '',
    createdAtMs: now,
    updatedAtMs: now,
  };
}

export async function fetchPublicSharedNotes(): Promise<StudyNoteDoc[]> {
  const path = 'sharedNotes';
  try {
    const q = query(collection(db, path), orderBy('updatedAtMs', 'desc'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as StudyNoteDoc);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function fetchPrivateCloudNotes(uid: string): Promise<StudyNoteDoc[]> {
  const path = `users/${uid}/privateNotes`;
  try {
    const q = query(collection(db, path), orderBy('updatedAtMs', 'desc'), limit(80));
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as StudyNoteDoc);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function savePublicSharedNote(
  uid: string,
  state: AppState,
  input: SaveStudyNoteInput,
): Promise<StudyNoteDoc> {
  if (!checkClientRateLimit(`shared_note_${uid}`, 10, 60_000)) {
    throw new Error('You are uploading notes too fast. Please wait a moment.');
  }
  const noteId = input.noteId || `sn_${Date.now()}_${uid.slice(0, 5)}`;
  const payload = normalizeNotePayload(noteId, uid, state, {...input, visibility: 'public'});
  const docPath = `sharedNotes/${noteId}`;

  try {
    if (input.noteId) {
      await updateDoc(doc(db, 'sharedNotes', noteId), {
        folderName: payload.folderName,
        subject: payload.subject,
        title: payload.title,
        body: payload.body,
        imageDataUrl: payload.imageDataUrl,
        attachmentName: payload.attachmentName,
        attachmentMime: payload.attachmentMime,
        attachmentSize: payload.attachmentSize,
        attachmentDataUrl: payload.attachmentDataUrl,
        updatedAtMs: payload.updatedAtMs,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, 'sharedNotes', noteId), {
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return payload;
  } catch (error) {
    handleFirestoreError(error, input.noteId ? OperationType.UPDATE : OperationType.CREATE, docPath);
  }
}

export async function deletePublicSharedNote(noteId: string): Promise<void> {
  const docPath = `sharedNotes/${noteId}`;
  try {
    await deleteDoc(doc(db, 'sharedNotes', noteId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}

export async function savePrivateCloudNote(
  uid: string,
  state: AppState,
  input: SaveStudyNoteInput,
): Promise<StudyNoteDoc> {
  const noteId = input.noteId || `pn_${Date.now()}_${uid.slice(0, 5)}`;
  const payload = normalizeNotePayload(noteId, uid, state, {...input, visibility: 'private'});
  const docPath = `users/${uid}/privateNotes/${noteId}`;

  try {
    if (input.noteId) {
      await updateDoc(doc(db, `users/${uid}/privateNotes`, noteId), {
        folderName: payload.folderName,
        subject: payload.subject,
        title: payload.title,
        body: payload.body,
        imageDataUrl: payload.imageDataUrl,
        attachmentName: payload.attachmentName,
        attachmentMime: payload.attachmentMime,
        attachmentSize: payload.attachmentSize,
        attachmentDataUrl: payload.attachmentDataUrl,
        updatedAtMs: payload.updatedAtMs,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(doc(db, `users/${uid}/privateNotes`, noteId), {
        ...payload,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return payload;
  } catch (error) {
    handleFirestoreError(error, input.noteId ? OperationType.UPDATE : OperationType.CREATE, docPath);
  }
}

export async function deletePrivateCloudNote(uid: string, noteId: string): Promise<void> {
  const docPath = `users/${uid}/privateNotes/${noteId}`;
  try {
    await deleteDoc(doc(db, `users/${uid}/privateNotes`, noteId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}
