import {useEffect, useMemo, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {
  ArrowLeft,
  Bookmark,
  BookOpenText,
  Calculator,
  Crown,
  Download,
  Edit3,
  FileCheck2,
  FileText,
  Folder,
  FolderOpen,
  Globe,
  ImagePlus,
  Lightbulb,
  Loader2,
  Lock,
  Paperclip,
  Play,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {DEMO_PUBLIC_NOTES, SeededPeerNote} from '../data/communitySeeds';
import {COURSES} from '../data/curriculum';
import {
  StudyNoteDoc,
  deletePrivateCloudNote,
  deletePublicSharedNote,
  fetchPrivateCloudNotes,
  fetchPublicSharedNotes,
  savePrivateCloudNote,
  savePublicSharedNote,
} from '../lib/notesSync';
import {PublicProfile, getGradeFromCourseId} from '../lib/socialSync';
import {
  AppState,
  ConceptStep,
  Course,
  CurriculumUnit,
  GradeLevel,
  Lesson,
} from '../types';
import {mergeCoursesById} from '../utils/merge';
import {
  compressImageFile,
  formatBytes,
  isSafeAttachmentDataUrl,
  isSafeImageDataUrl,
  readSafeNoteAttachment,
  sanitizeFilename,
} from '../utils/security';
import {getSubscriptionStatus} from '../utils/storage';
import {PlusBadge} from './PlusBadge';

interface NotesViewProps {
  state: AppState;
  customCourses?: Course[];
  onGoPlus?: () => void;
  onOpenPublicProfile?: (profile: PublicProfile) => void;
  onPracticeLesson: (courseId: string, lesson: Lesson, unit: CurriculumUnit) => void;
}

type VisibilityTab = 'public' | 'private';
type FileDetailFilter = 'all' | 'important' | 'example' | 'trick';

interface ExtractedNoteItem {
  id: string;
  category: 'important' | 'example' | 'trick';
  grade: GradeLevel;
  subject: string;
  courseId: string;
  unitNumber: number;
  unitTitle: string;
  lesson: Lesson;
  unit: CurriculumUnit;
  label: string;
  title: string;
  body: string;
  formulaLabel?: string;
  formula?: string;
  workedSteps?: string[];
  callout?: string;
  textbookPage?: string;
  tip?: string;
}

interface TextbookUnitFile {
  kind: 'textbook';
  id: string;
  folderId: string;
  grade: GradeLevel;
  subject: string;
  unitNumber: number;
  fileName: string;
  subtitle: string;
  isFree: boolean;
  items: ExtractedNoteItem[];
  counts: {important: number; example: number; trick: number};
}

interface PeerNoteFile {
  kind: 'peer';
  id: string;
  folderId: string;
  grade: GradeLevel;
  subject: string;
  fileName: string;
  isFree: boolean;
  peerNote: SeededPeerNote;
}

interface UploadedPublicNoteFile {
  kind: 'uploaded';
  id: string;
  folderId: string;
  grade: GradeLevel;
  subject: string;
  fileName: string;
  isFree: boolean;
  doc: StudyNoteDoc;
}

type PublicNoteFile = TextbookUnitFile | PeerNoteFile | UploadedPublicNoteFile;

interface PublicFolder {
  id: string;
  title: string;
  subtitle: string;
  grade: GradeLevel | 'all';
  subject: string;
  kind: 'subject' | 'community';
  files: PublicNoteFile[];
}

interface PrivateNoteFile {
  id: string;
  folderName: string;
  subject: string;
  title: string;
  body: string;
  updatedAt: string;
  imageDataUrl?: string;
  attachmentName?: string;
  attachmentMime?: string;
  attachmentSize?: number;
  attachmentDataUrl?: string;
  isCloud?: boolean;
}

const FREE_PRIVATE_NOTE_LIMIT = 5;
const FREE_PEER_PUBLIC_LIMIT = 2;

function loadSavedNoteIds(uid: string | null): string[] {
  try {
    const raw = window.localStorage.getItem(`nimo_saved_notes_${uid ?? 'guest'}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function saveSavedNoteIds(uid: string | null, ids: string[]): void {
  try {
    window.localStorage.setItem(`nimo_saved_notes_${uid ?? 'guest'}`, JSON.stringify(ids));
  } catch {
    // ignore storage limits
  }
}

function loadPrivateNotes(uid: string | null): PrivateNoteFile[] {
  try {
    const raw = window.localStorage.getItem(`nimo_private_notes_${uid ?? 'guest'}`);
    if (!raw) {
      return [
        {
          id: 'priv-starter-1',
          folderName: 'Exam Formula Sheet',
          subject: 'General Study',
          title: 'Quick Daily Revision Checklist.note',
          body: '1. Review Unit 1–2 definitions for 5 minutes.\n2. Re-write tough formulas from memory without peeking.\n3. Check Mistake Review Lab before sleeping.',
          updatedAt: 'Starter Note',
        },
      ];
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (n): n is PrivateNoteFile =>
        Boolean(n && typeof n.id === 'string' && typeof n.title === 'string' && typeof n.body === 'string'),
    );
  } catch {
    return [];
  }
}

function savePrivateNotes(uid: string | null, notes: PrivateNoteFile[]): void {
  try {
    window.localStorage.setItem(`nimo_private_notes_${uid ?? 'guest'}`, JSON.stringify(notes));
  } catch {
    // ignore storage limits
  }
}

function buildPublicFolders(allCourses: Course[]): PublicFolder[] {
  const folders: PublicFolder[] = [];

  for (const course of allCourses) {
    const files: PublicNoteFile[] = [];

    for (const unit of course.units) {
      const items: ExtractedNoteItem[] = [];
      const seenKeys = new Set<string>();

      if (unit.guideNotes.length > 0 && unit.lessons[0]) {
        const summaryBody = unit.guideNotes.map((gn) => `${gn.term}: ${gn.detail}`).join('\n');
        items.push({
          id: `${unit.id}-guide-summary`,
          category: 'important',
          grade: course.grade,
          subject: course.subject,
          courseId: course.id,
          unitNumber: unit.unitNumber,
          unitTitle: unit.title,
          lesson: unit.lessons[0],
          unit,
          label: 'Important Summary',
          title: `Unit ${unit.unitNumber}: ${unit.title} — Key Takeaways`,
          body: unit.guideSummary,
          formulaLabel: 'Essential Textbook Terms & Formulas',
          formula: summaryBody,
          textbookPage: course.textbookVerified ? course.textbookRef : undefined,
        });
      }

      for (const lesson of unit.lessons) {
        for (const step of lesson.steps) {
          if (step.type !== 'concept') continue;
          const cs = step as ConceptStep;
          if (cs.id.includes('-x-')) continue;

          const dedupeKey = `${course.id}:${cs.title.toLowerCase()}`;
          if (seenKeys.has(dedupeKey)) continue;
          seenKeys.add(dedupeKey);

          let category: 'important' | 'example' | 'trick' | null = null;
          let label = 'Important Concept';

          if (cs.variant === 'trick' || /shortcut|trick|trap|mnemonic/i.test(`${cs.kicker} ${cs.title}`)) {
            category = 'trick';
            label = 'Exam Trick';
          } else if (
            cs.variant === 'example' ||
            (Array.isArray(cs.workedSteps) && cs.workedSteps.length > 0) ||
            /worked example/i.test(cs.title)
          ) {
            category = 'example';
            label = 'Worked Example';
          } else if (
            cs.variant === 'formula' ||
            cs.variant === 'definition' ||
            Boolean(cs.formula) ||
            Boolean(cs.callout)
          ) {
            category = 'important';
            label = cs.variant === 'formula' || cs.formula ? 'Key Formula & Rule' : 'Important Concept';
          }

          if (!category) continue;

          items.push({
            id: `${course.id}-${cs.id}`,
            category,
            grade: course.grade,
            subject: course.subject,
            courseId: course.id,
            unitNumber: unit.unitNumber,
            unitTitle: unit.title,
            lesson,
            unit,
            label,
            title: cs.title,
            body: cs.body,
            formulaLabel: cs.formulaLabel,
            formula: cs.formula,
            workedSteps: cs.workedSteps,
            callout: cs.callout,
            textbookPage: cs.textbookPage,
            tip: cs.tipFromPip,
          });
        }
      }

      if (items.length === 0) continue;

      const folderId = `folder-${course.id}`;
      files.push({
        kind: 'textbook',
        id: `file-${course.id}-u${unit.unitNumber}`,
        folderId,
        grade: course.grade,
        subject: course.subject,
        unitNumber: unit.unitNumber,
        fileName: `Unit ${unit.unitNumber} · ${unit.title}.note`,
        subtitle: unit.guideSummary || `${items.length} textbook highlights`,
        isFree: true,
        items,
        counts: {
          important: items.filter((i) => i.category === 'important').length,
          example: items.filter((i) => i.category === 'example').length,
          trick: items.filter((i) => i.category === 'trick').length,
        },
      });
    }

    if (files.length > 0) {
      folders.push({
        id: `folder-${course.id}`,
        title: course.subject,
        subtitle: `Grade ${course.grade} · ${files.length} unit file${files.length === 1 ? '' : 's'}`,
        grade: course.grade,
        subject: course.subject,
        kind: 'subject',
        files,
      });
    }
  }

  // Classmate Shared Public Notes folder (live uploaded public notes + curated previews)
  const peerFiles: PeerNoteFile[] = DEMO_PUBLIC_NOTES.map((pn, idx) => ({
    kind: 'peer',
    id: `file-peer-${pn.id}`,
    folderId: 'folder-community-public',
    grade: pn.grade,
    subject: pn.subject,
    fileName: pn.fileTitle,
    isFree: idx < FREE_PEER_PUBLIC_LIMIT,
    peerNote: pn,
  }));

  folders.push({
    id: 'folder-community-public',
    title: 'Classmate Public Notes',
    subtitle: `Shared openly by Grade 9–12 scholars · ${peerFiles.length} files`,
    grade: 'all',
    subject: 'Community',
    kind: 'community',
    files: peerFiles,
  });

  return folders;
}

function mapCloudNoteToPrivate(d: StudyNoteDoc): PrivateNoteFile {
  return {
    id: d.noteId,
    folderName: d.folderName || 'My Study Folder',
    subject: d.subject || 'General',
    title: d.title,
    body: d.body,
    updatedAt: new Date(d.updatedAtMs || Date.now()).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    }),
    imageDataUrl: d.imageDataUrl && isSafeImageDataUrl(d.imageDataUrl) ? d.imageDataUrl : undefined,
    attachmentName: d.attachmentName || undefined,
    attachmentMime: d.attachmentMime || undefined,
    attachmentSize: d.attachmentSize || undefined,
    attachmentDataUrl:
      d.attachmentDataUrl && isSafeAttachmentDataUrl(d.attachmentDataUrl)
        ? d.attachmentDataUrl
        : undefined,
    isCloud: true,
  };
}

export function NotesView({
  state,
  customCourses = [],
  onGoPlus,
  onOpenPublicProfile,
  onPracticeLesson,
}: NotesViewProps) {
  const [visibilityTab, setVisibilityTab] = useState<VisibilityTab>('public');
  const [gradeFilter, setGradeFilter] = useState<GradeLevel>(() =>
    getGradeFromCourseId(state.activeCourseId),
  );
  const [query, setQuery] = useState('');
  const [openPublicFolderId, setOpenPublicFolderId] = useState<string | null>(null);
  const [openPrivateFolder, setOpenPrivateFolder] = useState<string | null>(null);

  const [activePublicFile, setActivePublicFile] = useState<PublicNoteFile | null>(null);
  const [fileDetailFilter, setFileDetailFilter] = useState<FileDetailFilter>('all');

  const [savedIds, setSavedIds] = useState<string[]>(() => loadSavedNoteIds(state.uid));
  const [privateNotes, setPrivateNotes] = useState<PrivateNoteFile[]>(() =>
    loadPrivateNotes(state.uid),
  );
  const [publicUploadedNotes, setPublicUploadedNotes] = useState<StudyNoteDoc[]>([]);

  // Note composer modal (supports Public & Private notes + Photo & safe File uploads)
  const [activePrivateFile, setActivePrivateFile] = useState<PrivateNoteFile | null>(null);
  const [composerOpen, setComposerOpen] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [draftVisibility, setDraftVisibility] = useState<'public' | 'private'>('private');
  const [draftFolder, setDraftFolder] = useState('My Study Folder');
  const [draftSubject, setDraftSubject] = useState('Physics');
  const [draftTitle, setDraftTitle] = useState('');
  const [draftBody, setDraftBody] = useState('');
  const [draftImageDataUrl, setDraftImageDataUrl] = useState('');
  const [draftAttachment, setDraftAttachment] = useState<{
    attachmentName: string;
    attachmentMime: string;
    attachmentSize: number;
    attachmentDataUrl: string;
  } | null>(null);
  const [draftError, setDraftError] = useState<string | null>(null);
  const [savingNote, setSavingNote] = useState(false);

  // Plus unlock modal
  const [plusPromptReason, setPlusPromptReason] = useState<string | null>(null);

  const subStatus = getSubscriptionStatus(state.isPlus, state.plusExpiresAt);

  useEffect(() => {
    setSavedIds(loadSavedNoteIds(state.uid));
    setPrivateNotes(loadPrivateNotes(state.uid));
  }, [state.uid]);

  // Load cloud Public Shared Notes & user's Private Cloud Notes when signed in
  useEffect(() => {
    if (!state.uid) return;
    let cancelled = false;
    void fetchPublicSharedNotes()
      .then((docs) => {
        if (!cancelled) setPublicUploadedNotes(docs);
      })
      .catch(() => {});
    void fetchPrivateCloudNotes(state.uid)
      .then((docs) => {
        if (cancelled || docs.length === 0) return;
        const mapped = docs.map(mapCloudNoteToPrivate);
        setPrivateNotes((prev) => {
          const seen = new Set(mapped.map((m) => m.id));
          const merged = [...mapped, ...prev.filter((p) => !seen.has(p.id))];
          savePrivateNotes(state.uid, merged);
          return merged;
        });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [state.uid]);

  useEffect(() => {
    setOpenPublicFolderId(null);
  }, [gradeFilter, visibilityTab]);

  const allCourses = useMemo(
    () => mergeCoursesById(COURSES, customCourses),
    [customCourses],
  );

  const availableGrades = useMemo(
    () => Array.from(new Set(allCourses.map((c) => c.grade))).sort((a, b) => a - b),
    [allCourses],
  );

  const activeGradeFilter: GradeLevel = availableGrades.includes(gradeFilter)
    ? gradeFilter
    : availableGrades[0] ?? 9;

  const allPublicFolders = useMemo(() => {
    const base = buildPublicFolders(allCourses);
    const uploadedFiles: UploadedPublicNoteFile[] = publicUploadedNotes.map((doc) => ({
      kind: 'uploaded',
      id: doc.noteId,
      folderId: 'folder-community-public',
      grade: getGradeFromCourseId(state.activeCourseId),
      subject: doc.subject || 'General',
      fileName: doc.title,
      isFree: true,
      doc,
    }));
    return base.map((folder) =>
      folder.id === 'folder-community-public'
        ? {
            ...folder,
            subtitle: `Shared by scholars + your uploads · ${uploadedFiles.length + folder.files.length} files`,
            files: [...uploadedFiles, ...folder.files],
          }
        : folder,
    );
  }, [allCourses, publicUploadedNotes, state.activeCourseId]);

  const visiblePublicFolders = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allPublicFolders
      .filter((f) => f.grade === 'all' || f.grade === activeGradeFilter)
      .filter((f) => {
        if (!q) return true;
        if (f.title.toLowerCase().includes(q) || f.subject.toLowerCase().includes(q)) return true;
        return f.files.some((file) => {
          if (file.fileName.toLowerCase().includes(q)) return true;
          if (file.kind === 'peer') {
            return (
              file.peerNote.summary.toLowerCase().includes(q) ||
              (file.peerNote.formula ?? '').toLowerCase().includes(q)
            );
          }
          if (file.kind === 'uploaded') {
            return `${file.doc.body} ${file.doc.authorName} ${file.doc.subject}`
              .toLowerCase()
              .includes(q);
          }
          return file.items.some((item) =>
            `${item.title} ${item.body} ${item.formula ?? ''}`.toLowerCase().includes(q),
          );
        });
      });
  }, [allPublicFolders, activeGradeFilter, query]);

  const openPublicFolder = useMemo(
    () => allPublicFolders.find((f) => f.id === openPublicFolderId) ?? null,
    [allPublicFolders, openPublicFolderId],
  );

  const privateFolders = useMemo(() => {
    const q = query.trim().toLowerCase();
    const map = new Map<string, PrivateNoteFile[]>();
    for (const n of privateNotes) {
      if (q && !`${n.folderName} ${n.subject} ${n.title} ${n.body}`.toLowerCase().includes(q)) {
        continue;
      }
      const key = n.folderName.trim() || 'My Study Folder';
      map.set(key, [...(map.get(key) ?? []), n]);
    }
    return Array.from(map.entries()).map(([folderName, files]) => ({folderName, files}));
  }, [privateNotes, query]);

  const savedSet = useMemo(() => new Set(savedIds), [savedIds]);

  const toggleSaveItem = (id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev];
      saveSavedNoteIds(state.uid, next);
      return next;
    });
  };

  const handleOpenPublicFile = (file: PublicNoteFile) => {
    if (!file.isFree && !subStatus.active) {
      setPlusPromptReason(
        file.kind === 'textbook'
          ? `Unit 1 is free for every student. Unlock "${file.fileName}" and all Unit 2+ textbook summaries, worked examples, and exam tricks with Nimo Plus.`
          : `Starter classmate notes are free. Unlock all shared public notes across Ethiopia with Nimo Plus.`,
      );
      return;
    }
    setFileDetailFilter('all');
    setActivePublicFile(file);
  };

  const handleOpenCreateNote = (defaultVis: 'public' | 'private') => {
    if (defaultVis === 'private' && !subStatus.active && privateNotes.length >= FREE_PRIVATE_NOTE_LIMIT) {
      setPlusPromptReason(
        `Free accounts include up to ${FREE_PRIVATE_NOTE_LIMIT} private notes. Upgrade to Nimo Plus for unlimited private notes & uploads.`,
      );
      return;
    }
    setEditingNoteId(null);
    setDraftVisibility(defaultVis);
    setDraftFolder(openPrivateFolder || 'My Study Folder');
    setDraftSubject('Physics');
    setDraftTitle('');
    setDraftBody('');
    setDraftImageDataUrl('');
    setDraftAttachment(null);
    setDraftError(null);
    setComposerOpen(true);
  };

  const handleOpenEditPrivate = (note: PrivateNoteFile) => {
    setEditingNoteId(note.id);
    setDraftVisibility('private');
    setDraftFolder(note.folderName);
    setDraftSubject(note.subject);
    setDraftTitle(note.title.replace(/\.note$/i, ''));
    setDraftBody(note.body);
    setDraftImageDataUrl(note.imageDataUrl || '');
    setDraftAttachment(
      note.attachmentDataUrl && note.attachmentName
        ? {
            attachmentName: note.attachmentName,
            attachmentMime: note.attachmentMime || 'application/octet-stream',
            attachmentSize: note.attachmentSize || 0,
            attachmentDataUrl: note.attachmentDataUrl,
          }
        : null,
    );
    setDraftError(null);
    setActivePrivateFile(null);
    setComposerOpen(true);
  };

  const handlePickNotePhoto = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setDraftError(null);
    try {
      const compressed = await compressImageFile(file, 960, 0.78);
      setDraftImageDataUrl(compressed);
    } catch (err) {
      setDraftError(err instanceof Error ? err.message : 'Could not load photo.');
    }
  };

  const handlePickNoteFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setDraftError(null);
    try {
      const encoded = await readSafeNoteAttachment(file);
      setDraftAttachment(encoded);
    } catch (err) {
      setDraftError(err instanceof Error ? err.message : 'Could not attach file.');
    }
  };

  const handleSaveNote = async () => {
    const cleanTitle = draftTitle.trim();
    const cleanBody = draftBody.trim();
    if (!cleanTitle || (!cleanBody && !draftImageDataUrl && !draftAttachment)) {
      setDraftError('Add a title plus text, a photo, or a study file.');
      return;
    }
    const formattedTitle = cleanTitle.endsWith('.note') ? cleanTitle : `${cleanTitle}.note`;
    const folderName = draftFolder.trim() || 'My Study Folder';
    const subject = draftSubject.trim() || 'General';
    const timestamp = new Date().toLocaleDateString('en-US', {month: 'short', day: 'numeric'});

    setSavingNote(true);
    setDraftError(null);
    try {
      if (draftVisibility === 'public') {
        if (!state.uid) {
          setDraftError('Sign in to publish a public note for other students.');
          return;
        }
        const saved = await savePublicSharedNote(state.uid, state, {
          noteId: editingNoteId && publicUploadedNotes.some((n) => n.noteId === editingNoteId)
            ? editingNoteId
            : undefined,
          visibility: 'public',
          folderName,
          subject,
          title: formattedTitle,
          body: cleanBody || 'Shared study attachment.',
          imageDataUrl: draftImageDataUrl || undefined,
          attachmentName: draftAttachment?.attachmentName,
          attachmentMime: draftAttachment?.attachmentMime,
          attachmentSize: draftAttachment?.attachmentSize,
          attachmentDataUrl: draftAttachment?.attachmentDataUrl,
        });
        setPublicUploadedNotes((prev) => [saved, ...prev.filter((p) => p.noteId !== saved.noteId)]);
        setVisibilityTab('public');
        setOpenPublicFolderId('folder-community-public');
        setComposerOpen(false);
        return;
      }

      // Private note (Firestore cloud sync when signed in + local cache fallback)
      if (state.uid) {
        const saved = await savePrivateCloudNote(state.uid, state, {
          noteId: editingNoteId && editingNoteId.startsWith('pn_') ? editingNoteId : undefined,
          visibility: 'private',
          folderName,
          subject,
          title: formattedTitle,
          body: cleanBody || 'Attached study file.',
          imageDataUrl: draftImageDataUrl || undefined,
          attachmentName: draftAttachment?.attachmentName,
          attachmentMime: draftAttachment?.attachmentMime,
          attachmentSize: draftAttachment?.attachmentSize,
          attachmentDataUrl: draftAttachment?.attachmentDataUrl,
        });
        const mapped = mapCloudNoteToPrivate(saved);
        setPrivateNotes((prev) => {
          const next = [mapped, ...prev.filter((n) => n.id !== mapped.id && n.id !== editingNoteId)];
          savePrivateNotes(state.uid, next);
          return next;
        });
      } else {
        setPrivateNotes((prev) => {
          let next: PrivateNoteFile[];
          if (editingNoteId) {
            next = prev.map((n) =>
              n.id === editingNoteId
                ? {
                    ...n,
                    folderName,
                    subject,
                    title: formattedTitle,
                    body: cleanBody || 'Attached study file.',
                    updatedAt: timestamp,
                    imageDataUrl: draftImageDataUrl || undefined,
                    attachmentName: draftAttachment?.attachmentName,
                    attachmentMime: draftAttachment?.attachmentMime,
                    attachmentSize: draftAttachment?.attachmentSize,
                    attachmentDataUrl: draftAttachment?.attachmentDataUrl,
                  }
                : n,
            );
          } else {
            const created: PrivateNoteFile = {
              id: `priv-${Date.now()}`,
              folderName,
              subject,
              title: formattedTitle,
              body: cleanBody || 'Attached study file.',
              updatedAt: timestamp,
              imageDataUrl: draftImageDataUrl || undefined,
              attachmentName: draftAttachment?.attachmentName,
              attachmentMime: draftAttachment?.attachmentMime,
              attachmentSize: draftAttachment?.attachmentSize,
              attachmentDataUrl: draftAttachment?.attachmentDataUrl,
            };
            next = [created, ...prev];
          }
          savePrivateNotes(state.uid, next);
          return next;
        });
      }
      setComposerOpen(false);
      setOpenPrivateFolder(folderName);
    } catch (err) {
      setDraftError(err instanceof Error ? err.message : 'Could not save note. Please try again.');
    } finally {
      setSavingNote(false);
    }
  };

  const handleDeletePrivateNote = (noteId: string) => {
    setPrivateNotes((prev) => {
      const next = prev.filter((n) => n.id !== noteId);
      savePrivateNotes(state.uid, next);
      return next;
    });
    if (state.uid && noteId.startsWith('pn_')) {
      void deletePrivateCloudNote(state.uid, noteId).catch(() => {});
    }
    if (activePrivateFile?.id === noteId) {
      setActivePrivateFile(null);
    }
  };

  const handleDeletePublicUploaded = async (noteId: string) => {
    setPublicUploadedNotes((prev) => prev.filter((n) => n.noteId !== noteId));
    setActivePublicFile(null);
    try {
      await deletePublicSharedNote(noteId);
    } catch {
      // Ignore if already removed
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#2F7D00] dark:text-[#89E219] mb-1">
            <BookOpenText className="w-4 h-4" />
            <span>Study Files & Folders</span>
            {subStatus.active ? (
              <PlusBadge compact />
            ) : (
              <span className="ml-1 inline-flex items-center gap-1 text-[10px] font-extrabold text-[#5E3FE0] dark:text-[#C5B7FF]">
                <Crown className="w-3 h-3" /> Plus Mode
              </span>
            )}
          </div>
          <h1 className="font-display font-bold text-3xl text-[#3C3C3C] dark:text-white">
            Textbook & Personal Notes
          </h1>
          <p className="text-sm font-semibold text-[#777777] dark:text-slate-400 mt-0.5">
            Open any folder to browse unit files. Every textbook Unit Summary is public & free — key rules, examples & tricks included.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-72 shrink-0">
          <Search className="w-4 h-4 text-[#777777] dark:text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search folders, files, formulas..."
            className="w-full h-11 pl-10 pr-4 rounded-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] text-sm font-semibold text-[#3C3C3C] dark:text-white focus:outline-none focus:border-[#1CB0F6]"
          />
        </div>
      </div>

      {/* Plus Mode Banner for Free Learners */}
      {!subStatus.active && (
        <div className="mb-5 rounded-2xl border-2 border-[#B6A4FF] dark:border-[#7B5CFF]/50 bg-[#EFEAFF] dark:bg-[#7B5CFF]/15 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#3C3C3C] dark:text-slate-100">
            <Crown className="w-5 h-5 text-[#7B5CFF] shrink-0" />
            <span>
              <strong>All Unit Summary textbook notes</strong> &{' '}
              <strong>{FREE_PRIVATE_NOTE_LIMIT} private notes</strong> are public and free! Upgrade to Nimo Plus for unlimited private files & extra classmate notes.
            </span>
          </div>
          {onGoPlus && (
            <button
              type="button"
              onClick={onGoPlus}
              className="btn-3d btn-3d-purple px-4 h-9 rounded-xl font-display font-bold text-xs cursor-pointer whitespace-nowrap self-start sm:self-center shrink-0"
            >
              Unlock Plus
            </button>
          )}
        </div>
      )}

      {/* Primary Public vs. Private Switcher */}
      <div className="grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-[#F7F7F7] dark:bg-[#1B2B32] mb-5">
        <button
          type="button"
          onClick={() => setVisibilityTab('public')}
          className={`h-11 rounded-xl font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${
            visibilityTab === 'public'
              ? 'bg-white dark:bg-[#24363F] text-[#1899D6] dark:text-[#38BDF8] shadow-sm'
              : 'text-[#777777] dark:text-slate-400'
          }`}
        >
          <Globe className="w-4 h-4" />
          <span>Public Notes</span>
        </button>
        <button
          type="button"
          onClick={() => setVisibilityTab('private')}
          className={`h-11 rounded-xl font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${
            visibilityTab === 'private'
              ? 'bg-white dark:bg-[#24363F] text-[#2F7D00] dark:text-[#89E219] shadow-sm'
              : 'text-[#777777] dark:text-slate-400'
          }`}
        >
          <Lock className="w-4 h-4" />
          <span>Private Notes ({privateNotes.length})</span>
        </button>
      </div>

      {/* ==================== PUBLIC NOTES (FOLDERS -> FILES) ==================== */}
      {visibilityTab === 'public' && (
        <div>
          {/* Grade Selector (only when multiple grades exist) */}
          {!openPublicFolder && availableGrades.length > 1 && (
            <div className="flex items-center gap-1 p-1 bg-[#F7F7F7] dark:bg-[#1B2B32] rounded-2xl mb-5">
              {availableGrades.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGradeFilter(g)}
                  className={`flex-1 py-2.5 rounded-xl font-display font-bold text-xs sm:text-sm cursor-pointer transition-colors ${
                    activeGradeFilter === g
                      ? 'bg-white dark:bg-[#24363F] text-[#1899D6] dark:text-[#38BDF8] shadow-sm'
                      : 'text-[#777777] dark:text-slate-400 hover:text-[#3C3C3C] dark:hover:text-white'
                  }`}
                >
                  Grade {g}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleOpenCreateNote('public')}
                className="ml-auto btn-3d btn-3d-blue px-3.5 h-9 rounded-xl font-display font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Upload Public Note</span>
              </button>
            </div>
          )}

          {openPublicFolder ? (
            /* Open Folder View -> List of Clickable Note Files */
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setOpenPublicFolderId(null)}
                  className="inline-flex items-center gap-2 px-3.5 h-10 rounded-xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] font-display font-bold text-xs text-[#3C3C3C] dark:text-white hover:bg-[#F7F7F7] dark:hover:bg-[#24363F] cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>All Folders</span>
                </button>
                <div className="text-right">
                  <div className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white">
                    {openPublicFolder.title}
                  </div>
                  <div className="text-xs font-semibold text-[#777777] dark:text-slate-400">
                    {openPublicFolder.subtitle}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {openPublicFolder.files.map((file) => {
                  const unlocked = file.isFree || subStatus.active;
                  return (
                    <button
                      key={file.id}
                      type="button"
                      onClick={() => handleOpenPublicFile(file)}
                      className={`text-left rounded-3xl border-2 p-4 sm:p-5 transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                        unlocked
                          ? 'border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] hover:border-[#1CB0F6] hover:shadow-sm'
                          : 'border-[#E5E5E5] dark:border-[#2F4651] bg-[#FAFAFA] dark:bg-[#152228] opacity-90 hover:border-[#7B5CFF]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          <div
                            className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                              unlocked
                                ? 'bg-[#DDF4FF] dark:bg-[#1CB0F6]/20 text-[#1899D6] dark:text-[#5FD0FF]'
                                : 'bg-[#EFEAFF] dark:bg-[#7B5CFF]/20 text-[#7B5CFF]'
                            }`}
                          >
                            {unlocked ? (
                              <FileText className="w-5 h-5" />
                            ) : (
                              <Lock className="w-5 h-5" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="font-display font-bold text-base text-[#3C3C3C] dark:text-white leading-snug">
                              {file.fileName}
                            </div>
                            <p className="text-xs font-semibold text-[#777777] dark:text-slate-400 mt-1 line-clamp-2">
                              {file.kind === 'textbook'
                                ? file.subtitle
                                : file.kind === 'uploaded'
                                  ? `${file.doc.authorName} (@${file.doc.authorUsername}) · ${file.doc.subject}`
                                  : `${file.peerNote.authorName} (${file.peerNote.authorHandle}) · Grade ${file.peerNote.grade}`}
                            </p>
                          </div>
                        </div>

                        {file.isFree ? (
                          <span className="px-2 py-0.5 rounded-md bg-[#EFFFE2] dark:bg-[#1A3312] text-[#2F7D00] dark:text-[#89E219] text-[10px] font-extrabold uppercase shrink-0">
                            Free
                          </span>
                        ) : !subStatus.active ? (
                          <PlusBadge compact />
                        ) : null}
                      </div>

                      <div className="pt-2.5 border-t border-[#F0F0F0] dark:border-[#24363F] flex items-center justify-between text-[11px] font-bold text-[#777777] dark:text-slate-400">
                        {file.kind === 'textbook' ? (
                          <span>
                            {file.counts.important} Important · {file.counts.example} Examples ·{' '}
                            {file.counts.trick} Tricks
                          </span>
                        ) : file.kind === 'uploaded' ? (
                          <span>
                            {file.doc.imageDataUrl ? 'Photo · ' : ''}
                            {file.doc.attachmentName ? 'File · ' : ''}
                            {new Date(file.doc.updatedAtMs).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                            })}
                          </span>
                        ) : (
                          <span>{file.peerNote.updatedLabel}</span>
                        )}
                        <span className={unlocked ? 'text-[#1899D6]' : 'text-[#7B5CFF]'}>
                          {unlocked ? 'Open file →' : 'Unlock →'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Public Subject Folders Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {visiblePublicFolders.map((folder) => {
                const freeFilesCount = folder.files.filter((f) => f.isFree).length;
                const isCommunity = folder.kind === 'community';
                return (
                  <button
                    key={folder.id}
                    type="button"
                    onClick={() => setOpenPublicFolderId(folder.id)}
                    className={`text-left rounded-3xl border-2 p-5 transition-all cursor-pointer flex flex-col justify-between gap-4 hover:shadow-sm ${
                      isCommunity
                        ? 'border-[#84D8FF] dark:border-[#1CB0F6]/50 bg-[#EEF9FF]/60 dark:bg-[#132934]'
                        : 'border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] hover:border-[#1CB0F6]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                          isCommunity
                            ? 'bg-[#1CB0F6] text-white'
                            : 'bg-[#FFF4D6] dark:bg-[#FFC800]/20 text-[#D97706] dark:text-[#FFC800]'
                        }`}
                      >
                        <Folder className="w-6 h-6 fill-current" />
                      </div>
                      <span className="text-[11px] font-extrabold text-[#1899D6] dark:text-[#5FD0FF] bg-[#EEF9FF] dark:bg-[#1CB0F6]/15 px-2.5 py-1 rounded-lg">
                        {folder.files.length} file{folder.files.length === 1 ? '' : 's'}
                      </span>
                    </div>

                    <div>
                      <h2 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white">
                        {folder.title}
                      </h2>
                      <p className="text-xs font-semibold text-[#777777] dark:text-slate-400 mt-1">
                        {folder.subtitle}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#F0F0F0] dark:border-[#24363F] flex items-center justify-between text-xs font-bold">
                      <span className="text-[#2F7D00] dark:text-[#89E219]">
                        {isCommunity
                          ? subStatus.active
                            ? 'All files unlocked'
                            : `${freeFilesCount} free preview`
                          : 'All unit summaries free'}
                      </span>
                      <span className="text-[#1899D6] dark:text-[#5FD0FF]">Open folder →</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ==================== PRIVATE NOTES (TEXT, PHOTOS & FILES) ==================== */}
      {visibilityTab === 'private' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#FAFAFA] dark:bg-[#1B2B32] px-4 py-3">
            <div className="text-xs font-semibold text-[#555555] dark:text-slate-300">
              Private study notes with photos & files (PDF, TXT, DOC, images) saved just for you.
            </div>
            <button
              type="button"
              onClick={() => handleOpenCreateNote('private')}
              className="btn-3d btn-3d-green px-4 h-10 rounded-xl font-display font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer shrink-0 self-start sm:self-center"
            >
              <Plus className="w-4 h-4" />
              <span>Upload Private Note</span>
            </button>
          </div>

          {openPrivateFolder ? (
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setOpenPrivateFolder(null)}
                  className="inline-flex items-center gap-2 px-3.5 h-10 rounded-xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] font-display font-bold text-xs text-[#3C3C3C] dark:text-white cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>All Private Folders</span>
                </button>
                <div className="font-display font-bold text-lg text-[#3C3C3C] dark:text-white">
                  {openPrivateFolder}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {(privateFolders.find((f) => f.folderName === openPrivateFolder)?.files ?? []).map(
                  (note) => (
                    <button
                      key={note.id}
                      type="button"
                      onClick={() => setActivePrivateFile(note)}
                      className="text-left rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] hover:border-[#58CC02] p-5 flex flex-col justify-between gap-3 cursor-pointer transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-11 h-11 rounded-2xl bg-[#EFFFE2] dark:bg-[#58CC02]/20 text-[#2F7D00] dark:text-[#89E219] flex items-center justify-center shrink-0">
                          <FileText className="w-5 h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[11px] font-extrabold text-[#2F7D00] dark:text-[#89E219] uppercase">
                            {note.subject}
                          </div>
                          <div className="font-display font-bold text-base text-[#3C3C3C] dark:text-white truncate">
                            {note.title}
                          </div>
                          <p className="text-xs font-semibold text-[#777777] dark:text-slate-400 mt-1 line-clamp-2 whitespace-pre-line">
                            {note.body}
                          </p>
                        </div>
                      </div>
                      <div className="pt-2 border-t border-[#F0F0F0] dark:border-[#24363F] flex items-center justify-between text-[11px] font-bold text-[#777777] dark:text-slate-400">
                        <span>{note.updatedAt}</span>
                        <span className="text-[#2F7D00] dark:text-[#89E219]">Open file →</span>
                      </div>
                    </button>
                  ),
                )}
              </div>
            </div>
          ) : privateFolders.length === 0 ? (
            <div className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] p-10 text-center">
              <FolderOpen className="w-9 h-9 text-[#58CC02] mx-auto mb-2" />
              <h2 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white">
                No private folders yet
              </h2>
              <p className="text-sm font-semibold text-[#777777] dark:text-slate-400 mt-1">
                Create a note or upload a photo / PDF study file to keep organized.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {privateFolders.map((folder) => (
                <button
                  key={folder.folderName}
                  type="button"
                  onClick={() => setOpenPrivateFolder(folder.folderName)}
                  className="text-left rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] hover:border-[#58CC02] p-5 flex flex-col justify-between gap-4 cursor-pointer transition-all"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="w-12 h-12 rounded-2xl bg-[#EFFFE2] dark:bg-[#58CC02]/20 text-[#2F7D00] dark:text-[#89E219] flex items-center justify-center shrink-0">
                      <Folder className="w-6 h-6 fill-current" />
                    </div>
                    <span className="text-[11px] font-extrabold text-[#2F7D00] dark:text-[#89E219] bg-[#EFFFE2] dark:bg-[#58CC02]/15 px-2.5 py-1 rounded-lg">
                      {folder.files.length} file{folder.files.length === 1 ? '' : 's'}
                    </span>
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white">
                      {folder.folderName}
                    </h2>
                    <p className="text-xs font-semibold text-[#777777] dark:text-slate-400 mt-1 truncate">
                      Private text notes · {folder.files.map((f) => f.subject).slice(0, 2).join(', ')}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#F0F0F0] dark:border-[#24363F] flex items-center justify-between text-xs font-bold text-[#2F7D00] dark:text-[#89E219]">
                    <span>Notes & Files</span>
                    <span>Open folder →</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ==================== MODAL: OPEN PUBLIC NOTE FILE ==================== */}
      <AnimatePresence>
        {activePublicFile && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setActivePublicFile(null)}
          >
            <motion.div
              initial={{y: 44, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: 44, opacity: 0}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white dark:bg-[#1B2B32] rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 max-h-[88vh] flex flex-col"
            >
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#E5E5E5] dark:border-[#2F4651]">
                <div className="min-w-0">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#1899D6] dark:text-[#5FD0FF]">
                    Grade {activePublicFile.grade} · {activePublicFile.subject}
                  </div>
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-[#3C3C3C] dark:text-white mt-0.5">
                    {activePublicFile.fileName}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePublicFile(null)}
                  className="w-9 h-9 rounded-xl hover:bg-[#F7F7F7] dark:hover:bg-[#24363F] flex items-center justify-center cursor-pointer shrink-0"
                  aria-label="Close file"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {activePublicFile.kind === 'uploaded' ? (
                <div className="overflow-y-auto py-4 space-y-4">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenPublicProfile?.({
                          uid: activePublicFile.doc.authorId,
                          name: activePublicFile.doc.authorName,
                          username: activePublicFile.doc.authorUsername,
                          school: 'Ethiopian Scholar',
                          avatarId: activePublicFile.doc.authorAvatarId || 'owl',
                          grade: activePublicFile.grade,
                          xp: 0,
                          streak: 0,
                        })
                      }
                      className="text-xs font-bold text-[#1899D6] hover:underline cursor-pointer"
                    >
                      Shared by {activePublicFile.doc.authorName} (@{activePublicFile.doc.authorUsername})
                    </button>
                    {state.uid === activePublicFile.doc.authorId && (
                      <button
                        type="button"
                        onClick={() => void handleDeletePublicUploaded(activePublicFile.doc.noteId)}
                        className="px-3 h-8 rounded-xl text-xs font-bold text-[#FF4B4B] hover:bg-[#FFDFE0] dark:hover:bg-[#3A191B] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>

                  <div className="p-4 rounded-2xl bg-[#F7F7F7] dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] text-sm font-semibold text-[#3C3C3C] dark:text-slate-100 whitespace-pre-line leading-relaxed">
                    {activePublicFile.doc.body}
                  </div>

                  {activePublicFile.doc.imageDataUrl &&
                    isSafeImageDataUrl(activePublicFile.doc.imageDataUrl) && (
                      <img
                        src={activePublicFile.doc.imageDataUrl}
                        alt={activePublicFile.doc.title}
                        className="w-full max-h-[420px] object-contain rounded-2xl border border-[#E5E5E5] dark:border-[#2F4651] bg-[#FAFAFA] dark:bg-[#131F24]"
                      />
                    )}

                  {activePublicFile.doc.attachmentDataUrl &&
                    activePublicFile.doc.attachmentName &&
                    isSafeAttachmentDataUrl(activePublicFile.doc.attachmentDataUrl) && (
                      <a
                        href={activePublicFile.doc.attachmentDataUrl}
                        download={sanitizeFilename(activePublicFile.doc.attachmentName)}
                        className="flex items-center justify-between gap-3 p-3.5 rounded-2xl border-2 border-[#84D8FF] bg-[#EEF9FF] dark:bg-[#132934] text-xs font-bold text-[#0B5D86] dark:text-[#7DD3FC]"
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <Paperclip className="w-4 h-4 shrink-0" />
                          <span className="truncate">{activePublicFile.doc.attachmentName}</span>
                          {activePublicFile.doc.attachmentSize ? (
                            <span className="text-[10px] opacity-75 shrink-0">
                              ({formatBytes(activePublicFile.doc.attachmentSize)})
                            </span>
                          ) : null}
                        </span>
                        <span className="inline-flex items-center gap-1 shrink-0">
                          <Download className="w-4 h-4" /> Save
                        </span>
                      </a>
                    )}
                </div>
              ) : activePublicFile.kind === 'peer' ? (
                <div className="overflow-y-auto py-4 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#777777] dark:text-slate-300">
                    <span>Shared by {activePublicFile.peerNote.authorName}</span>
                    {activePublicFile.peerNote.authorIsPlus && <PlusBadge compact />}
                    <span className="text-[#1899D6]">{activePublicFile.peerNote.authorHandle}</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#F7F7F7] dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651]">
                    <div className="text-[11px] font-extrabold uppercase text-[#1899D6] mb-1">
                      Important Summary
                    </div>
                    <p className="text-sm font-semibold text-[#3C3C3C] dark:text-slate-100 leading-relaxed">
                      {activePublicFile.peerNote.summary}
                    </p>
                  </div>
                  {activePublicFile.peerNote.formula && (
                    <div className="p-4 rounded-2xl bg-[#EEF9FF] dark:bg-[#132934] border border-[#84D8FF]">
                      <div className="text-[11px] font-extrabold uppercase text-[#1899D6] mb-1">
                        Key Formula / Rule
                      </div>
                      <pre className="font-mono text-xs sm:text-sm font-bold text-[#3C3C3C] dark:text-white whitespace-pre-wrap">
                        {activePublicFile.peerNote.formula}
                      </pre>
                    </div>
                  )}
                  {activePublicFile.peerNote.trick && (
                    <div className="p-4 rounded-2xl bg-[#FFF4D6] dark:bg-[#FF9600]/15 text-[#92400E] dark:text-[#FCD34D] text-xs sm:text-sm font-bold">
                      Exam Trick: {activePublicFile.peerNote.trick}
                    </div>
                  )}
                </div>
              ) : (
                <>
                  {/* Category filter inside the opened textbook unit file */}
                  <div className="grid grid-cols-4 gap-1.5 py-3">
                    {(
                      [
                        {id: 'all', label: `All (${activePublicFile.items.length})`, icon: BookOpenText},
                        {
                          id: 'important',
                          label: `Rules (${activePublicFile.counts.important})`,
                          icon: Calculator,
                        },
                        {
                          id: 'example',
                          label: `Examples (${activePublicFile.counts.example})`,
                          icon: FileCheck2,
                        },
                        {id: 'trick', label: `Tricks (${activePublicFile.counts.trick})`, icon: Lightbulb},
                      ] as const
                    ).map((f) => {
                      const Icon = f.icon;
                      const active = fileDetailFilter === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setFileDetailFilter(f.id)}
                          className={`h-9 px-2 rounded-xl text-[11px] font-extrabold inline-flex items-center justify-center gap-1 cursor-pointer border transition-colors ${
                            active
                              ? 'bg-[#DDF4FF] dark:bg-[#1CB0F6]/20 border-[#1CB0F6] text-[#0B5D86] dark:text-[#5FD0FF]'
                              : 'bg-white dark:bg-[#131F24] border-[#E5E5E5] dark:border-[#2F4651] text-[#777777] dark:text-slate-300'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{f.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex-1 overflow-y-auto space-y-4 pr-1 pb-2">
                    {activePublicFile.items
                      .filter(
                        (item) =>
                          fileDetailFilter === 'all' || item.category === fileDetailFilter,
                      )
                      .map((note) => {
                        const isSaved = savedSet.has(note.id);
                        const isTrick = note.category === 'trick';
                        const isExample = note.category === 'example';
                        return (
                          <article
                            key={note.id}
                            className="rounded-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#FAFAFA] dark:bg-[#131F24] p-4 space-y-3"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <div
                                  className={`text-[10px] font-extrabold uppercase tracking-wider ${
                                    isTrick
                                      ? 'text-[#B45309] dark:text-[#FFC800]'
                                      : isExample
                                        ? 'text-[#2F7D00] dark:text-[#89E219]'
                                        : 'text-[#1899D6] dark:text-[#5FD0FF]'
                                  }`}
                                >
                                  {note.label}
                                  {note.textbookPage ? ` · ${note.textbookPage}` : ''}
                                </div>
                                <h3 className="font-display font-bold text-base text-[#3C3C3C] dark:text-white mt-0.5">
                                  {note.title}
                                </h3>
                              </div>
                              <button
                                type="button"
                                onClick={() => toggleSaveItem(note.id)}
                                className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 cursor-pointer ${
                                  isSaved
                                    ? 'border-[#FFC800] bg-[#FFFBEB] dark:bg-[#FFC800]/20 text-[#D97706] dark:text-[#FFC800]'
                                    : 'border-[#E5E5E5] dark:border-[#2F4651] text-[#777777]'
                                }`}
                                aria-label={isSaved ? 'Remove bookmark' : 'Bookmark note'}
                              >
                                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                              </button>
                            </div>

                            <p className="text-xs sm:text-sm font-semibold text-[#555555] dark:text-slate-300 leading-relaxed">
                              {note.body}
                            </p>

                            {note.formula && (
                              <div className="p-3 rounded-xl bg-white dark:bg-[#1B2B32] border border-[#E5E5E5] dark:border-[#2F4651]">
                                {note.formulaLabel && (
                                  <div className="text-[10px] font-extrabold uppercase text-[#777777] dark:text-slate-400 mb-1">
                                    {note.formulaLabel}
                                  </div>
                                )}
                                <pre className="font-mono text-xs font-semibold text-[#3C3C3C] dark:text-slate-100 whitespace-pre-wrap">
                                  {note.formula}
                                </pre>
                              </div>
                            )}

                            {note.workedSteps && note.workedSteps.length > 0 && (
                              <ol className="space-y-1.5">
                                {note.workedSteps.map((ws, idx) => (
                                  <li
                                    key={idx}
                                    className="flex items-start gap-2 text-xs font-semibold text-[#3C3C3C] dark:text-slate-200 bg-white dark:bg-[#1B2B32] px-3 py-2 rounded-xl"
                                  >
                                    <span className="w-5 h-5 rounded-md bg-[#58CC02] text-white font-display font-bold text-[11px] flex items-center justify-center shrink-0">
                                      {idx + 1}
                                    </span>
                                    <span>{ws}</span>
                                  </li>
                                ))}
                              </ol>
                            )}

                            {note.callout && (
                              <div
                                className={`px-3 py-2 rounded-xl text-xs font-bold ${
                                  isTrick
                                    ? 'bg-[#FFF4D6] dark:bg-[#FF9600]/15 text-[#92400E] dark:text-[#FCD34D]'
                                    : 'bg-[#EEF9FF] dark:bg-[#1CB0F6]/15 text-[#0B5D86] dark:text-[#7DD3FC]'
                                }`}
                              >
                                {note.callout}
                              </div>
                            )}

                            <div className="pt-2 border-t border-[#E5E5E5] dark:border-[#24363F] flex items-center justify-between gap-2">
                              <span className="text-[11px] font-bold text-[#777777] dark:text-slate-400 truncate">
                                {note.lesson.title}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  setActivePublicFile(null);
                                  onPracticeLesson(note.courseId, note.lesson, note.unit);
                                }}
                                className="btn-3d btn-3d-blue h-8 px-3 rounded-xl font-display font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer shrink-0"
                              >
                                <Play className="w-3 h-3 fill-current" />
                                <span>Practice</span>
                              </button>
                            </div>
                          </article>
                        );
                      })}
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== MODAL: OPEN PRIVATE TEXT NOTE FILE ==================== */}
      <AnimatePresence>
        {activePrivateFile && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setActivePrivateFile(null)}
          >
            <motion.div
              initial={{y: 44, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: 44, opacity: 0}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-white dark:bg-[#1B2B32] rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 space-y-4 max-h-[85vh] flex flex-col"
            >
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#E5E5E5] dark:border-[#2F4651]">
                <div className="min-w-0">
                  <div className="text-[11px] font-extrabold uppercase text-[#2F7D00] dark:text-[#89E219]">
                    Private · {activePrivateFile.folderName} · {activePrivateFile.subject}
                  </div>
                  <h2 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white mt-0.5">
                    {activePrivateFile.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePrivateFile(null)}
                  className="w-9 h-9 rounded-xl hover:bg-[#F7F7F7] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-3">
                <div className="p-4 rounded-2xl bg-[#FAFAFA] dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] text-sm font-semibold text-[#3C3C3C] dark:text-slate-100 whitespace-pre-line leading-relaxed">
                  {activePrivateFile.body}
                </div>
                {activePrivateFile.imageDataUrl &&
                  isSafeImageDataUrl(activePrivateFile.imageDataUrl) && (
                    <img
                      src={activePrivateFile.imageDataUrl}
                      alt={activePrivateFile.title}
                      className="w-full max-h-80 object-contain rounded-2xl border border-[#E5E5E5] dark:border-[#2F4651] bg-[#FAFAFA] dark:bg-[#131F24]"
                    />
                  )}
                {activePrivateFile.attachmentDataUrl &&
                  activePrivateFile.attachmentName &&
                  isSafeAttachmentDataUrl(activePrivateFile.attachmentDataUrl) && (
                    <a
                      href={activePrivateFile.attachmentDataUrl}
                      download={sanitizeFilename(activePrivateFile.attachmentName)}
                      className="flex items-center justify-between gap-3 p-3.5 rounded-2xl border-2 border-[#86EFAC] bg-[#F0FDF4] dark:bg-[#122618] text-xs font-bold text-[#166534] dark:text-[#86EFAC]"
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <Paperclip className="w-4 h-4 shrink-0" />
                        <span className="truncate">{activePrivateFile.attachmentName}</span>
                        {activePrivateFile.attachmentSize ? (
                          <span className="text-[10px] opacity-75 shrink-0">
                            ({formatBytes(activePrivateFile.attachmentSize)})
                          </span>
                        ) : null}
                      </span>
                      <span className="inline-flex items-center gap-1 shrink-0">
                        <Download className="w-4 h-4" /> Save
                      </span>
                    </a>
                  )}
              </div>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleDeletePrivateNote(activePrivateFile.id)}
                  className="px-4 h-10 rounded-xl text-xs font-bold text-[#FF4B4B] hover:bg-[#FFDFE0] dark:hover:bg-[#3A191B] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenEditPrivate(activePrivateFile)}
                  className="btn-3d btn-3d-blue px-5 h-10 rounded-xl font-display font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>Edit Text Note</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== MODAL: CREATE / UPLOAD PUBLIC OR PRIVATE NOTE ==================== */}
      <AnimatePresence>
        {composerOpen && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setComposerOpen(false)}
          >
            <motion.div
              initial={{y: 44, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: 44, opacity: 0}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg bg-white dark:bg-[#1B2B32] rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 space-y-3.5 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white">
                    {editingNoteId ? 'Edit Study Note' : 'Upload Study Note'}
                  </h2>
                  <p className="text-[11px] font-semibold text-[#777777] dark:text-slate-400">
                    Share publicly or save privately — attach photos or PDF/text/DOC files.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setComposerOpen(false)}
                  className="w-9 h-9 rounded-xl hover:bg-[#F7F7F7] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Public vs Private Selector */}
              {!editingNoteId && (
                <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[#F3F4F6] dark:bg-[#131F24]">
                  <button
                    type="button"
                    onClick={() => setDraftVisibility('private')}
                    className={`h-9 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                      draftVisibility === 'private'
                        ? 'bg-white dark:bg-[#24363F] text-[#2F7D00] dark:text-[#89E219] shadow-sm'
                        : 'text-[#777777]'
                    }`}
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Private (Only me)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDraftVisibility('public')}
                    className={`h-9 rounded-xl text-xs font-display font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                      draftVisibility === 'public'
                        ? 'bg-white dark:bg-[#24363F] text-[#1899D6] dark:text-[#5FD0FF] shadow-sm'
                        : 'text-[#777777]'
                    }`}
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Public (Everyone)</span>
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={draftFolder}
                  onChange={(e) => setDraftFolder(e.target.value)}
                  placeholder="Folder name (e.g. Exam Formulas)"
                  className="h-10 px-3.5 rounded-xl bg-[#F7F7F7] dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] text-sm font-bold text-[#3C3C3C] dark:text-white"
                />
                <input
                  type="text"
                  value={draftSubject}
                  onChange={(e) => setDraftSubject(e.target.value)}
                  placeholder="Subject (e.g. Physics)"
                  className="h-10 px-3.5 rounded-xl bg-[#F7F7F7] dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] text-sm font-bold text-[#3C3C3C] dark:text-white"
                />
              </div>

              <input
                type="text"
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                placeholder="Note title (e.g. Unit 3 Motion Formulas)"
                className="w-full h-10 px-3.5 rounded-xl bg-[#F7F7F7] dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] text-sm font-bold text-[#3C3C3C] dark:text-white"
              />

              <textarea
                value={draftBody}
                onChange={(e) => setDraftBody(e.target.value)}
                placeholder="Write simple notes, key points, formulas, or examples..."
                rows={5}
                className="w-full p-3.5 rounded-xl bg-[#F7F7F7] dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] text-sm font-semibold text-[#3C3C3C] dark:text-white resize-none"
              />

              {/* Photo & File Upload Pickers */}
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-xl bg-[#F0F9FF] dark:bg-[#132934] border border-[#84D8FF] text-xs font-bold text-[#0B5D86] dark:text-[#7DD3FC] cursor-pointer">
                  <ImagePlus className="w-4 h-4" />
                  <span>{draftImageDataUrl ? 'Change Photo' : 'Upload Photo'}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handlePickNotePhoto}
                    className="hidden"
                  />
                </label>

                <label className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-xl bg-[#F0FDF4] dark:bg-[#122618] border border-[#86EFAC] text-xs font-bold text-[#166534] dark:text-[#86EFAC] cursor-pointer">
                  <Paperclip className="w-4 h-4" />
                  <span>{draftAttachment ? 'Replace File' : 'Upload File'}</span>
                  <input
                    type="file"
                    accept=".pdf,.txt,.md,.csv,.doc,.docx,.jpg,.jpeg,.png,.webp"
                    onChange={handlePickNoteFile}
                    className="hidden"
                  />
                </label>
                <span className="text-[10px] font-semibold text-[#94A3B8]">
                  PDF, TXT, DOC, JPG, PNG (≤ 360 KB)
                </span>
              </div>

              {draftImageDataUrl && (
                <div className="relative rounded-2xl overflow-hidden border border-[#E5E5E5] dark:border-[#2F4651]">
                  <img
                    src={draftImageDataUrl}
                    alt="Note attachment preview"
                    className="w-full max-h-44 object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setDraftImageDataUrl('')}
                    aria-label="Remove photo"
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/65 text-white flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {draftAttachment && (
                <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F0FDF4] dark:bg-[#122618] border border-[#86EFAC] text-xs font-bold text-[#166534] dark:text-[#86EFAC]">
                  <span className="flex items-center gap-2 min-w-0">
                    <Paperclip className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{draftAttachment.attachmentName}</span>
                    <span className="text-[10px] opacity-75 shrink-0">
                      ({formatBytes(draftAttachment.attachmentSize)})
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setDraftAttachment(null)}
                    aria-label="Remove file"
                    className="text-[#166534] dark:text-[#86EFAC] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {draftError && (
                <p className="text-xs font-bold text-[#FF4B4B]">{draftError}</p>
              )}

              <button
                type="button"
                disabled={savingNote || !draftTitle.trim()}
                onClick={() => void handleSaveNote()}
                className={`btn-3d w-full h-11 rounded-2xl font-display font-bold text-sm cursor-pointer disabled:opacity-50 inline-flex items-center justify-center gap-2 ${
                  draftVisibility === 'public' ? 'btn-3d-blue' : 'btn-3d-green'
                }`}
              >
                {savingNote && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>
                  {editingNoteId
                    ? 'Save Changes'
                    : draftVisibility === 'public'
                      ? 'Publish Public Note'
                      : 'Save Private Note'}
                </span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== MODAL: NIMO PLUS GATE ==================== */}
      <AnimatePresence>
        {plusPromptReason && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setPlusPromptReason(null)}
          >
            <motion.div
              initial={{y: 40, opacity: 0}}
              animate={{y: 0, opacity: 1}}
              exit={{y: 40, opacity: 0}}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-white dark:bg-[#1B2B32] rounded-t-3xl sm:rounded-3xl p-6 text-center space-y-4"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#7B5CFF] to-[#5E3FE0] text-white flex items-center justify-center mx-auto shadow-md">
                <Sparkles className="w-7 h-7" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 mb-1">
                  <PlusBadge />
                </div>
                <h3 className="font-display font-bold text-2xl text-[#3C3C3C] dark:text-white">
                  Unlock Full Study Notes
                </h3>
                <p className="text-sm font-semibold text-[#777777] dark:text-slate-300 mt-1.5 leading-relaxed">
                  {plusPromptReason}
                </p>
              </div>
              <div className="flex flex-col gap-2.5">
                {onGoPlus && (
                  <button
                    type="button"
                    onClick={() => {
                      setPlusPromptReason(null);
                      onGoPlus();
                    }}
                    className="btn-3d btn-3d-purple w-full h-11 rounded-2xl font-display font-bold text-sm cursor-pointer"
                  >
                    Upgrade to Nimo Plus
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setPlusPromptReason(null)}
                  className="btn-3d btn-3d-white w-full h-10 rounded-2xl font-bold text-xs cursor-pointer"
                >
                  Stay on Free Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
