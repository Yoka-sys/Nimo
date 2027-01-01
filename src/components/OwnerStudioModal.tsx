import {useEffect, useMemo, useState} from 'react';
import {motion} from 'framer-motion';
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Cloud,
  FileText,
  Folder,
  Loader2,
  LogOut,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {COURSES} from '../data/curriculum';
import {
  deleteCustomCourse,
  deleteCustomExam,
  saveCustomCourse,
  saveCustomExam,
} from '../lib/communitySync';
import {
  clearDriveAccessToken,
  connectGoogleDrive,
  getDriveAccessToken,
  preloadGoogleDriveClient,
} from '../lib/firebase';
import {Course, CurriculumUnit, ExamQuestion, ExamSet, GradeLevel} from '../types';

interface OwnerStudioModalProps {
  ownerUid: string;
  customCourses: Course[];
  customExams: ExamSet[];
  onRefreshStudio: () => Promise<void>;
  onClose: () => void;
}

interface DriveItem {
  id: string;
  name: string;
  mimeType: string;
  size?: string;
  modifiedTime?: string;
}

const SUBJECTS = [
  'Biology',
  'Chemistry',
  'Economics',
  'English',
  'Geography',
  'History',
  'Mathematics',
  'Physics',
];

const ACCENT_BY_SUBJECT: Record<string, ExamSet['accent']> = {
  Biology: 'green',
  Chemistry: 'teal',
  Economics: 'orange',
  English: 'purple',
  Geography: 'teal',
  History: 'orange',
  Mathematics: 'blue',
  Physics: 'purple',
};

const SAMPLE_COURSE_JSON = `{
  "id": "g9-eng-custom",
  "grade": 9,
  "subject": "English",
  "shortTitle": "English · G9",
  "code": "ENG-09",
  "accent": "orange",
  "textbookRef": "MoE New Curriculum · Grade 9 English",
  "description": "Grammar, reading comprehension, and writing essentials.",
  "units": [
    {
      "id": "g9-eng-u1",
      "unitNumber": 1,
      "title": "Learning to Learn",
      "subtitle": "Study skills and tenses",
      "color": "orange",
      "guideSummary": "Use present simple for habits and routines.",
      "guideNotes": [
        { "term": "Present Simple", "detail": "She studies every evening." }
      ],
      "lessons": [
        {
          "id": "g9-eng-u1-l1",
          "title": "Daily Habits Tense",
          "shortLabel": "Tenses",
          "xp": 25,
          "durationMin": 4,
          "kind": "lesson",
          "steps": [
            {
              "id": "e9-1-s1",
              "type": "concept",
              "variant": "definition",
              "kicker": "Grade 9 English · Unit 1",
              "title": "Present Simple Habits",
              "body": "Add -s or -es for he, she, and it when describing daily routines.",
              "tipFromPip": "Signal words: always, usually, every day."
            }
          ]
        }
      ]
    }
  ]
}`;

const SAMPLE_EXAM_JSON = `{
  "id": "exam-g12-eng-custom",
  "grade": 12,
  "subject": "English",
  "year": "2016 E.C.",
  "title": "Grade 12 Grammar Practice",
  "durationMin": 10,
  "accent": "orange",
  "questions": [
    {
      "id": "qe1",
      "prompt": "If I ___ harder last year, I would have passed easily.",
      "options": ["study", "studied", "had studied", "will study"],
      "correctIndex": 2,
      "explanation": "Third conditional uses if + past perfect, would have + past participle."
    }
  ]
}`;

function formatBytes(bytesStr?: string): string {
  const n = Number(bytesStr || 0);
  if (!n) return '';
  if (n >= 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.round(n / 1024)} KB`;
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const res = typeof reader.result === 'string' ? reader.result : '';
      const comma = res.indexOf(',');
      resolve(comma >= 0 ? res.slice(comma + 1) : res);
    };
    reader.onerror = () => reject(new Error('Could not read the selected file.'));
    reader.readAsDataURL(file);
  });
}

async function fetchJsonWithTimeout<T>(
  url: string,
  init: RequestInit,
  timeoutMs = 120000,
): Promise<T> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(url, {...init, signal: controller.signal});
    const raw = await resp.text();
    let parsed: (T & {error?: string}) | null = null;
    try {
      parsed = JSON.parse(raw) as T & {error?: string};
    } catch {
      parsed = null;
    }
    if (!resp.ok) {
      if (parsed?.error) throw new Error(parsed.error);
      if (resp.status === 413) {
        throw new Error('This file is too large for upload (max 32 MB). Split the PDF and retry.');
      }
      if (resp.status === 429) {
        throw new Error('Rate limit reached. Waiting a moment to retry...');
      }
      if (resp.status === 502 || resp.status === 504) {
        throw new Error('Server timed out while reading the PDF chunk. Retrying or try a smaller PDF.');
      }
      throw new Error(`Import failed (${resp.status}). Please retry.`);
    }
    if (!parsed) {
      throw new Error('Server returned an unexpected non-JSON response. Please retry.');
    }
    return parsed;
  } catch (err) {
    if ((err as {name?: string})?.name === 'AbortError') {
      throw new Error('Request timed out while processing the PDF chunk.');
    }
    throw err;
  } finally {
    window.clearTimeout(timer);
  }
}

interface ExtractedPastQuestion extends ExamQuestion {
  topic?: string;
  trick?: string;
}

function buildPracticeCourseFromPastPaper(opts: {
  courseId: string;
  grade: GradeLevel;
  subject: string;
  title: string;
  year: string;
  accent: ExamSet['accent'];
  questions: ExtractedPastQuestion[];
}): Course {
  const byTopic = new Map<string, ExtractedPastQuestion[]>();
  for (const q of opts.questions) {
    const topic = (q.topic || `${opts.subject} Past Paper`).trim();
    const list = byTopic.get(topic) ?? [];
    list.push(q);
    byTopic.set(topic, list);
  }

  const colors: Array<CurriculumUnit['color']> = [opts.accent, 'teal', 'blue', 'purple', 'orange', 'green'];
  const units: CurriculumUnit[] = Array.from(byTopic.entries())
    .slice(0, 8)
    .map(([topic, qs], uIdx) => {
      const unitId = `${opts.courseId}-u${uIdx + 1}`;
      const guideNotes = qs
        .filter((q) => q.trick || q.explanation)
        .slice(0, 4)
        .map((q, i) => ({
          term: q.textbookRef || `${topic} · Q${i + 1}`,
          detail: (q.trick || q.explanation).slice(0, 220),
        }));

      // Split topic questions into bite-sized Practice lessons (max 6 MCQs each)
      const chunkSize = 6;
      const lessons: CurriculumUnit['lessons'] = [];
      for (let start = 0; start < qs.length; start += chunkSize) {
        const chunk = qs.slice(start, start + chunkSize);
        const lIdx = lessons.length;
        const lId = `${unitId}-l${lIdx + 1}`;
        const leadTrick = chunk.find((q) => q.trick)?.trick || chunk[0]?.explanation || '';
        const steps: CurriculumUnit['lessons'][number]['steps'] = [
          {
            id: `${lId}-trick`,
            type: 'concept',
            variant: 'trick',
            kicker: `${opts.year} Past Paper · Practice`,
            textbookPage: chunk[0]?.textbookRef || topic,
            title: `${topic} — Exam Focus`,
            body: leadTrick || `Practice real Grade ${opts.grade} ${opts.subject} questions from ${opts.title}.`,
            callout: `${chunk.length} real past-exam questions in this drill`,
            tipFromPip: 'Read every option carefully—past papers love tempting second-best distractors!',
          },
          ...chunk.map((q, qIdx) => ({
            id: `${lId}-q${qIdx + 1}`,
            type: 'mcq' as const,
            prompt: q.prompt,
            options: q.options,
            correctIndex: q.correctIndex,
            explanation: q.explanation,
          })),
        ];

        lessons.push({
          id: lId,
          title: `${topic} Drill ${lIdx + 1}`,
          shortLabel: `Drill ${lIdx + 1}`,
          xp: 25 + chunk.length * 3,
          durationMin: Math.max(3, Math.round(chunk.length * 1.2)),
          kind: start + chunkSize >= qs.length ? 'boss' : 'practice',
          steps,
        });
      }

      return {
        id: unitId,
        unitNumber: uIdx + 1,
        title: topic,
        subtitle: `${qs.length} solved questions from ${opts.year}`,
        color: colors[uIdx % colors.length],
        guideSummary: `Focused past-paper practice on ${topic} (${opts.title}, ${opts.year}).`,
        guideNotes:
          guideNotes.length > 0
            ? guideNotes
            : [{term: topic, detail: `Past paper questions from ${opts.title}.`}],
        lessons,
      };
    });

  const codePrefix = opts.subject.slice(0, 3).toUpperCase().replace(/[^A-Z]/g, 'X');
  return {
    id: opts.courseId,
    grade: opts.grade,
    subject: opts.subject,
    shortTitle: `${opts.subject} · ${opts.year}`.slice(0, 36),
    code: `${codePrefix}${opts.grade}-P`,
    accent: opts.accent,
    textbookRef: `Past Exam Practice · ${opts.title} (${opts.year})`.slice(0, 120),
    description: `Interactive topic-by-topic practice generated from ${opts.title} (${opts.questions.length} past exam questions).`,
    textbookVerified: true,
    units,
  };
}

export function OwnerStudioModal({
  ownerUid,
  customCourses,
  customExams,
  onRefreshStudio,
  onClose,
}: OwnerStudioModalProps) {
  const [mode, setMode] = useState<'drive' | 'course' | 'exam'>('drive');

  // Manual JSON state
  const [jsonInput, setJsonInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Drive Importer state
  const [driveToken, setDriveToken] = useState<string | null>(() => getDriveAccessToken());
  const [driveItems, setDriveItems] = useState<DriveItem[]>([]);
  const [driveLoading, setDriveLoading] = useState(false);
  const [driveSearch, setDriveSearch] = useState('');
  const [folderStack, setFolderStack] = useState<Array<{id: string; name: string}>>([
    {id: 'root', name: 'My Drive'},
  ]);
  const [selectedDriveFile, setSelectedDriveFile] = useState<DriveItem | null>(null);
  const [localFile, setLocalFile] = useState<File | null>(null);

  const [targetGrade, setTargetGrade] = useState<GradeLevel>(9);
  const [targetSubject, setTargetSubject] = useState<string>('Physics');
  const [targetCourseId, setTargetCourseId] = useState<string>('');
  const [importKind, setImportKind] = useState<'textbook' | 'past-exam'>('textbook');
  const [includeExam60, setIncludeExam60] = useState(true);
  const [pastExamYear, setPastExamYear] = useState('2016 E.C.');
  const [pastExamTitle, setPastExamTitle] = useState('');
  const [pastExamDuration, setPastExamDuration] = useState(60);
  const [includePracticeCourse, setIncludePracticeCourse] = useState(true);
  const [importStep, setImportStep] = useState<{label: string; pct: number} | null>(null);
  const [importSummary, setImportSummary] = useState<{
    courseTitle: string;
    units: number;
    examQuestions: number;
  } | null>(null);

  const matchingGradeCourses = useMemo(
    () => COURSES.filter((c) => c.grade === targetGrade),
    [targetGrade],
  );

  useEffect(() => {
    const match = matchingGradeCourses.find((c) => c.subject === targetSubject);
    setTargetCourseId(match ? match.id : '');
  }, [matchingGradeCourses, targetSubject]);

  const currentFolder = folderStack[folderStack.length - 1];

  const loadDriveFolder = async (token: string, folderId: string, queryText = '') => {
    setDriveLoading(true);
    setErrorMsg('');
    try {
      const escaped = queryText.replace(/'/g, "\\'").trim();
      const qParts = [
        'trashed = false',
        "(mimeType = 'application/pdf' or mimeType = 'application/vnd.google-apps.folder' or mimeType = 'application/vnd.google-apps.document')",
      ];
      if (escaped) {
        qParts.push(`name contains '${escaped}'`);
      } else {
        qParts.push(`'${folderId}' in parents`);
      }
      const url = new URL('https://www.googleapis.com/drive/v3/files');
      url.searchParams.set('q', qParts.join(' and '));
      url.searchParams.set('fields', 'files(id,name,mimeType,size,modifiedTime)');
      url.searchParams.set('orderBy', 'folder,name');
      url.searchParams.set('pageSize', '60');

      const resp = await fetch(url.toString(), {
        headers: {Authorization: `Bearer ${token}`},
      });
      if (resp.status === 401 || resp.status === 403) {
        clearDriveAccessToken();
        setDriveToken(null);
        throw new Error('Google Drive access expired. Please click Connect Google Drive again.');
      }
      if (!resp.ok) {
        throw new Error(`Could not load Google Drive files (${resp.status}).`);
      }
      const data = (await resp.json()) as {files?: DriveItem[]};
      setDriveItems(data.files ?? []);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to browse Google Drive.');
    } finally {
      setDriveLoading(false);
    }
  };

  useEffect(() => {
    if (mode === 'drive') {
      void preloadGoogleDriveClient().catch(() => {
        // Fallback Firebase popup remains available if GIS script cannot load
      });
    }
  }, [mode]);

  useEffect(() => {
    if (mode === 'drive' && driveToken) {
      void loadDriveFolder(driveToken, currentFolder.id, driveSearch);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, driveToken, currentFolder.id]);

  const handleConnectDrive = async () => {
    setErrorMsg('');
    setStatusMsg('');
    setDriveLoading(true);
    try {
      const token = await connectGoogleDrive();
      setDriveToken(token);
      setFolderStack([{id: 'root', name: 'My Drive'}]);
      setStatusMsg('Google Drive connected! Pick any Grade 9–12 textbook PDF.');
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Google Drive connection was cancelled.',
      );
    } finally {
      setDriveLoading(false);
    }
  };

  const handleDisconnectDrive = () => {
    clearDriveAccessToken();
    setDriveToken(null);
    setDriveItems([]);
    setSelectedDriveFile(null);
    setStatusMsg('Disconnected from Google Drive.');
  };

  const handleRunImport = async () => {
    setErrorMsg('');
    setStatusMsg('');
    setImportSummary(null);

    if (!selectedDriveFile && !localFile) {
      setErrorMsg('Select a PDF from Google Drive or choose a local textbook file first.');
      return;
    }

    if (selectedDriveFile && !driveToken) {
      setErrorMsg('Reconnect Google Drive before importing a Drive file.');
      return;
    }

    if (!selectedDriveFile && localFile) {
      if (localFile.size > 32 * 1024 * 1024) {
        setErrorMsg('Local file exceeds the 32 MB limit. Split the PDF or compress it before importing.');
        return;
      }
      const lowerName = localFile.name.toLowerCase();
      if (lowerName.endsWith('.docx') || lowerName.endsWith('.doc')) {
        setErrorMsg('DOC/DOCX files cannot be parsed directly. Export the textbook to PDF or TXT first.');
        return;
      }
    }

    setBusy(true);
    try {
      let localBase64 = '';
      if (!selectedDriveFile && localFile) {
        setImportStep({label: 'Reading local textbook file…', pct: 10});
        localBase64 = await fileToBase64(localFile);
      }

      const headers: Record<string, string> = {'Content-Type': 'application/json'};
      if (selectedDriveFile && driveToken) {
        headers.Authorization = `Bearer ${driveToken}`;
      }

      const initialSourcePayload = selectedDriveFile
        ? {
            fileId: selectedDriveFile.id,
            fileName: selectedDriveFile.name,
            mimeType: selectedDriveFile.mimeType,
            grade: targetGrade,
            subject: targetSubject,
            targetCourseId: targetCourseId || undefined,
          }
        : {
            fileName: localFile!.name,
            mimeType: localFile!.type || 'application/pdf',
            dataBase64: localBase64,
            grade: targetGrade,
            subject: targetSubject,
            targetCourseId: targetCourseId || undefined,
          };

      const callWithSourceFallback = async <T,>(payload: Record<string, unknown>): Promise<T> => {
        for (let attempt = 0; attempt < 2; attempt++) {
          try {
            return await fetchJsonWithTimeout<T>('/api/ai/import-textbook', {
              method: 'POST',
              headers,
              body: JSON.stringify(payload),
            });
          } catch (err) {
            const msg = err instanceof Error ? err.message : '';
            if (localBase64 && /expired|missing file/i.test(msg)) {
              payload = {...payload, dataBase64: localBase64};
              continue;
            }
            if (attempt === 0 && /rate limit|timed out|502|504/i.test(msg)) {
              await new Promise((r) => window.setTimeout(r, 2500));
              continue;
            }
            throw err;
          }
        }
        throw new Error('Could not complete PDF chunk after retry.');
      };

      // Branch A: Past / Old Exam Paper -> Timed Exam Mode + Practice Mode + Optional Practice Roadmap
      if (importKind === 'past-exam') {
        const cleanYear = pastExamYear.trim() || 'Past Paper';
        const cleanTitle = pastExamTitle.trim();
        let sourceToken = '';
        let detectedTitle = cleanTitle || `Grade ${targetGrade} ${targetSubject} Past Exam`;
        let detectedYear = cleanYear;
        let collectedPast: ExtractedPastQuestion[] = [];
        let hasMore = true;
        let batchIdx = 0;

        while (hasMore && batchIdx < 4) {
          const pct = Math.min(82, 18 + (batchIdx + 1) * 16);
          setImportStep({
            label: `Extracting past exam questions Q${batchIdx * 25 + 1}–Q${batchIdx * 25 + 25}…`,
            pct,
          });
          const res = await callWithSourceFallback<{
            sourceToken?: string;
            detectedTitle?: string;
            detectedYear?: string;
            hasMore?: boolean;
            questions?: ExtractedPastQuestion[];
          }>({
            ...(batchIdx === 0 && !sourceToken
              ? initialSourcePayload
              : {
                  sourceToken,
                  fileId: selectedDriveFile?.id,
                  fileName: initialSourcePayload.fileName,
                  mimeType: initialSourcePayload.mimeType,
                  grade: targetGrade,
                  subject: targetSubject,
                }),
            action: 'past-exam-batch',
            batchIndex: batchIdx,
            examYear: cleanYear,
            examTitle: cleanTitle || undefined,
            existingPrompts: collectedPast.map((q) => q.prompt),
          });
          if (res.sourceToken) sourceToken = res.sourceToken;
          if (batchIdx === 0) {
            if (!cleanTitle && res.detectedTitle) detectedTitle = res.detectedTitle;
            if (!pastExamYear.trim() && res.detectedYear) detectedYear = res.detectedYear;
          }
          if (Array.isArray(res.questions)) {
            collectedPast = [...collectedPast, ...res.questions];
          }
          hasMore = Boolean(res.hasMore);
          batchIdx += 1;
        }

        if (collectedPast.length === 0) {
          throw new Error('No exam questions could be extracted from this past paper.');
        }

        const stamp = Date.now().toString(36).slice(-5);
        const examSlug = targetSubject.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 10) || 'exam';
        const cleanQuestions: ExamQuestion[] = collectedPast.map(({id, prompt, options, correctIndex, explanation, textbookRef}) => ({
          id,
          prompt,
          options,
          correctIndex,
          explanation,
          textbookRef,
        }));

        const pastExamSet: ExamSet = {
          id: `past-g${targetGrade}-${examSlug}-${stamp}`,
          grade: targetGrade,
          subject: targetSubject,
          year: detectedYear,
          title: detectedTitle,
          durationMin: Math.max(10, Math.min(180, Number(pastExamDuration) || 60)),
          accent: ACCENT_BY_SUBJECT[targetSubject] ?? 'purple',
          sourceType: 'past-exam',
          questions: cleanQuestions,
        };

        setImportStep({label: 'Publishing Exam Mode & Practice Mode to Nimo…', pct: 92});
        await saveCustomExam(ownerUid, pastExamSet);

        let practiceUnitsCount = 0;
        if (includePracticeCourse) {
          const practiceCourse = buildPracticeCourseFromPastPaper({
            courseId: `past-c-g${targetGrade}-${examSlug}-${stamp}`,
            grade: targetGrade,
            subject: targetSubject,
            title: detectedTitle,
            year: detectedYear,
            accent: ACCENT_BY_SUBJECT[targetSubject] ?? 'purple',
            questions: collectedPast,
          });
          if (JSON.stringify(practiceCourse).length <= 390000) {
            await saveCustomCourse(ownerUid, practiceCourse);
            practiceUnitsCount = practiceCourse.units.length;
          }
        }

        await onRefreshStudio();
        setImportSummary({
          courseTitle: detectedTitle,
          units: practiceUnitsCount,
          examQuestions: cleanQuestions.length,
        });
        setStatusMsg(
          `Published "${detectedTitle}" (${cleanQuestions.length} past exam questions in Exam Mode & Practice Mode${
            practiceUnitsCount > 0 ? ` + ${practiceUnitsCount} Roadmap Practice units` : ''
          }) live!`,
        );
        setImportStep(null);
        return;
      }

      // Branch B: Full Textbook -> Table of Contents outline + unit chunks + optional 60-Q Exam
      setImportStep({label: 'Reading textbook Table of Contents…', pct: 18});
      const outlineRes = await fetchJsonWithTimeout<{
        sourceToken: string;
        shortTitle: string;
        description: string;
        unitsOutline: Array<{unitNumber: number; title: string; subtitle: string; pageHint: string}>;
      }>('/api/ai/import-textbook', {
        method: 'POST',
        headers,
        body: JSON.stringify({...initialSourcePayload, action: 'outline'}),
      });

      const sourceToken = outlineRes.sourceToken;
      const unitsOutline = outlineRes.unitsOutline;
      const lightweightSourcePayload = {
        sourceToken,
        fileId: selectedDriveFile?.id,
        fileName: initialSourcePayload.fileName,
        mimeType: initialSourcePayload.mimeType,
        grade: targetGrade,
        subject: targetSubject,
        targetCourseId: targetCourseId || undefined,
      };

      // Generate 1 unit per chunk so large textbooks never stall or hit HTTP proxy timeouts
      const allUnits: CurriculumUnit[] = [];
      const totalBatches = Math.max(1, unitsOutline.length);
      for (let idx = 0; idx < unitsOutline.length; idx++) {
        const currentUnit = unitsOutline[idx];
        const pct = Math.round(24 + ((idx + 1) / totalBatches) * (includeExam60 ? 38 : 66));
        setImportStep({
          label: `Building Unit ${currentUnit.unitNumber}: ${currentUnit.title} (${idx + 1}/${totalBatches})…`,
          pct,
        });

        const unitRes = await callWithSourceFallback<{sourceToken?: string; units: CurriculumUnit[]}>({
          ...lightweightSourcePayload,
          action: 'unit-batch',
          startUnitIndex: idx,
          batchSize: 1,
          unitsOutline,
        });
        if (unitRes.sourceToken) {
          lightweightSourcePayload.sourceToken = unitRes.sourceToken;
        }
        if (Array.isArray(unitRes.units)) {
          allUnits.push(...unitRes.units);
        }
      }

      if (allUnits.length === 0) {
        throw new Error('Could not generate any valid units from this textbook.');
      }

      const slug = targetSubject.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 16);
      const courseId = targetCourseId || `g${targetGrade}-${slug}`;
      const codePrefix = targetSubject.slice(0, 3).toUpperCase().replace(/[^A-Z]/g, 'X');
      const generatedCourse: Course = {
        id: courseId,
        grade: targetGrade,
        subject: targetSubject,
        shortTitle: outlineRes.shortTitle || `${targetSubject} · G${targetGrade}`,
        code: `${codePrefix}-${String(targetGrade).padStart(2, '0')}`,
        accent: ACCENT_BY_SUBJECT[targetSubject] ?? 'blue',
        textbookRef: `MoE Textbook · ${initialSourcePayload.fileName}`.slice(0, 120),
        description:
          outlineRes.description ||
          `Complete Grade ${targetGrade} ${targetSubject} roadmap generated from ${initialSourcePayload.fileName}.`,
        textbookVerified: true,
        units: allUnits,
      };

      const examUnitsOutline = generatedCourse.units.map(
        (u) => `Unit ${u.unitNumber}: ${u.title}`,
      );

      let collectedQuestions: ExamQuestion[] = [];
      if (includeExam60) {
        for (let b = 0; b < 3; b++) {
          const pct = b === 0 ? 70 : b === 1 ? 80 : 90;
          setImportStep({
            label: `Writing Exam Room Q${b * 20 + 1}–Q${b * 20 + 20}…`,
            pct,
          });
          const jb = await callWithSourceFallback<{sourceToken?: string; questions?: ExamQuestion[]}>({
            ...lightweightSourcePayload,
            action: 'exam-batch',
            batchIndex: b,
            unitsOutline: examUnitsOutline,
            existingPrompts: collectedQuestions.map((q) => q.prompt),
          });
          if (jb.sourceToken) {
            lightweightSourcePayload.sourceToken = jb.sourceToken;
          }
          if (!Array.isArray(jb.questions)) {
            throw new Error(`Exam batch ${b + 1} failed.`);
          }
          collectedQuestions = [...collectedQuestions, ...jb.questions];
        }
      }

      setImportStep({label: 'Publishing course & exam to Nimo…', pct: 96});
      await saveCustomCourse(ownerUid, generatedCourse);

      if (includeExam60 && collectedQuestions.length > 0) {
        const examSlug = targetSubject.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 12);
        const examSet: ExamSet = {
          id: `exam-g${targetGrade}-${examSlug}-textbook-60`,
          grade: targetGrade,
          subject: targetSubject,
          year: 'New Curriculum',
          title: `Grade ${targetGrade} ${targetSubject} · Full ${collectedQuestions.length}-Question Textbook Exam`,
          durationMin: 60,
          accent: ACCENT_BY_SUBJECT[targetSubject] ?? 'blue',
          sourceType: 'textbook',
          questions: collectedQuestions,
        };
        await saveCustomExam(ownerUid, examSet);
      }

      await onRefreshStudio();
      setImportSummary({
        courseTitle: `${generatedCourse.shortTitle}`,
        units: generatedCourse.units.length,
        examQuestions: collectedQuestions.length,
      });
      setStatusMsg(
        `Published "${generatedCourse.shortTitle}" (${generatedCourse.units.length} units)${
          collectedQuestions.length > 0
            ? ` + ${collectedQuestions.length} Exam Room questions`
            : ''
        } live!`,
      );
      setImportStep(null);
    } catch (err) {
      setImportStep(null);
      setErrorMsg(
        err instanceof Error ? err.message : 'Textbook import failed. Please try again.',
      );
    } finally {
      setBusy(false);
    }
  };

  const handlePublishJson = async () => {
    setErrorMsg('');
    setStatusMsg('');
    if (!jsonInput.trim()) {
      setErrorMsg('Paste a valid JSON definition first or load a sample template.');
      return;
    }
    setBusy(true);
    try {
      const parsed = JSON.parse(jsonInput);
      if (mode === 'course') {
        if (!parsed.id || !parsed.subject || !Array.isArray(parsed.units)) {
          throw new Error('Course JSON needs id, subject, grade, and units[].');
        }
        await saveCustomCourse(ownerUid, parsed as Course);
        setStatusMsg(`Published course "${parsed.subject} (G${parsed.grade})" live!`);
      } else {
        if (!parsed.id || !parsed.title || !Array.isArray(parsed.questions)) {
          throw new Error('Exam JSON needs id, title, grade, subject, and questions[].');
        }
        await saveCustomExam(ownerUid, parsed as ExamSet);
        setStatusMsg(`Published exam "${parsed.title}" to the Exam Room!`);
      }
      setJsonInput('');
      await onRefreshStudio();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Invalid JSON format. Check brackets and commas.',
      );
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (kind: 'course' | 'exam', id: string) => {
    setBusy(true);
    setErrorMsg('');
    try {
      if (kind === 'course') await deleteCustomCourse(id);
      else await deleteCustomExam(id);
      await onRefreshStudio();
      setStatusMsg(`Removed ${kind} "${id}".`);
    } catch {
      setErrorMsg(`Could not delete ${id}.`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <motion.div
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <motion.div
        initial={{scale: 0.94, y: 18, opacity: 0}}
        animate={{scale: 1, y: 0, opacity: 1}}
        exit={{scale: 0.94, y: 18, opacity: 0}}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl bg-white dark:bg-[#1B2B32] rounded-3xl p-5 sm:p-6 max-h-[92vh] overflow-y-auto space-y-4"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-10 h-10 rounded-xl bg-[#EFEAFF] dark:bg-[#7B5CFF]/25 text-[#5E3FE0] dark:text-[#C5B7FF] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white">
                Owner Textbook &amp; Exam Studio
              </h2>
              <p className="text-xs font-semibold text-[#777777] dark:text-slate-400">
                Admin only · Import textbooks from Google Drive into roadmaps + 60-Q exams
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl hover:bg-[#F7F7F7] dark:hover:bg-[#24363F] flex items-center justify-center text-[#777777] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode switch */}
        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#F7F7F7] dark:bg-[#131F24]">
          <button
            type="button"
            onClick={() => {
              setMode('drive');
              setErrorMsg('');
            }}
            className={`h-10 rounded-lg font-display font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 cursor-pointer ${
              mode === 'drive'
                ? 'bg-white dark:bg-[#24363F] text-[#1CB0F6] shadow-sm'
                : 'text-[#777777] dark:text-slate-400'
            }`}
          >
            <Cloud className="w-4 h-4" />
            <span>Drive Import</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('course');
              setErrorMsg('');
            }}
            className={`h-10 rounded-lg font-display font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 cursor-pointer ${
              mode === 'course'
                ? 'bg-white dark:bg-[#24363F] text-[#58CC02] shadow-sm'
                : 'text-[#777777] dark:text-slate-400'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Courses ({customCourses.length})</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('exam');
              setErrorMsg('');
            }}
            className={`h-10 rounded-lg font-display font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 cursor-pointer ${
              mode === 'exam'
                ? 'bg-white dark:bg-[#24363F] text-[#7B5CFF] shadow-sm'
                : 'text-[#777777] dark:text-slate-400'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Exams ({customExams.length})</span>
          </button>
        </div>

        {statusMsg && (
          <div className="px-3 py-2.5 rounded-xl bg-[#D7FFB8] dark:bg-[#58CC02]/20 text-[#2F7D00] dark:text-[#A3F16E] text-xs font-extrabold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusMsg}</span>
          </div>
        )}
        {errorMsg && (
          <div className="px-3 py-2.5 rounded-xl bg-[#FFDFE0] dark:bg-[#3A191B] text-[#C81E1E] dark:text-[#FF9E9E] text-xs font-bold">
            {errorMsg}
          </div>
        )}

        {mode === 'drive' ? (
          <div className="space-y-4">
            {/* Import Type Switcher: Full Textbook vs Past / Old Exam Paper */}
            <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#F7F7F7] dark:bg-[#131F24] border-2 border-[#E5E5E5] dark:border-[#2F4651]">
              <button
                type="button"
                onClick={() => setImportKind('textbook')}
                className={`h-10 rounded-xl font-display font-bold text-xs cursor-pointer transition-colors ${
                  importKind === 'textbook'
                    ? 'bg-[#58CC02] text-white shadow-[0_2px_0_#46A302]'
                    : 'text-[#777777] dark:text-slate-400'
                }`}
              >
                Full Textbook → Roadmap
              </button>
              <button
                type="button"
                onClick={() => setImportKind('past-exam')}
                className={`h-10 rounded-xl font-display font-bold text-xs cursor-pointer transition-colors ${
                  importKind === 'past-exam'
                    ? 'bg-[#7B5CFF] text-white shadow-[0_2px_0_#5E3FE0]'
                    : 'text-[#777777] dark:text-slate-400'
                }`}
              >
                Past / Old Exam → Exam + Practice
              </button>
            </div>

            {/* Target configuration */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div>
                <label className="text-[11px] font-extrabold text-[#777777] dark:text-slate-400">
                  Grade Level
                </label>
                <select
                  value={targetGrade}
                  onChange={(e) => setTargetGrade(Number(e.target.value) as GradeLevel)}
                  className="mt-1 w-full h-10 px-3 rounded-xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#F7F7F7] dark:bg-[#131F24] text-sm font-bold text-[#3C3C3C] dark:text-white"
                >
                  {[9, 10, 11, 12].map((g) => (
                    <option key={g} value={g}>
                      Grade {g}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[11px] font-extrabold text-[#777777] dark:text-slate-400">
                  Subject
                </label>
                <select
                  value={targetSubject}
                  onChange={(e) => setTargetSubject(e.target.value)}
                  className="mt-1 w-full h-10 px-3 rounded-xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#F7F7F7] dark:bg-[#131F24] text-sm font-bold text-[#3C3C3C] dark:text-white"
                >
                  {SUBJECTS.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              {importKind === 'textbook' ? (
                <div>
                  <label className="text-[11px] font-extrabold text-[#777777] dark:text-slate-400">
                    Upgrade Course
                  </label>
                  <select
                    value={targetCourseId}
                    onChange={(e) => setTargetCourseId(e.target.value)}
                    className="mt-1 w-full h-10 px-3 rounded-xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#F7F7F7] dark:bg-[#131F24] text-sm font-bold text-[#3C3C3C] dark:text-white"
                  >
                    <option value="">Create new course</option>
                    {matchingGradeCourses.map((c) => (
                      <option key={c.id} value={c.id}>
                        Replace {c.shortTitle} ({c.id})
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <div>
                  <label className="text-[11px] font-extrabold text-[#777777] dark:text-slate-400">
                    Exam Year
                  </label>
                  <input
                    type="text"
                    value={pastExamYear}
                    onChange={(e) => setPastExamYear(e.target.value)}
                    placeholder="e.g. 2016 E.C."
                    className="mt-1 w-full h-10 px-3 rounded-xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#F7F7F7] dark:bg-[#131F24] text-sm font-bold text-[#3C3C3C] dark:text-white"
                  />
                </div>
              )}
            </div>

            {importKind === 'past-exam' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div className="sm:col-span-2">
                  <label className="text-[11px] font-extrabold text-[#777777] dark:text-slate-400">
                    Paper Title (optional auto-detect)
                  </label>
                  <input
                    type="text"
                    value={pastExamTitle}
                    onChange={(e) => setPastExamTitle(e.target.value)}
                    placeholder={`e.g. Grade ${targetGrade} ${targetSubject} 2016 E.C. Final`}
                    className="mt-1 w-full h-10 px-3 rounded-xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#F7F7F7] dark:bg-[#131F24] text-sm font-bold text-[#3C3C3C] dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-extrabold text-[#777777] dark:text-slate-400">
                    Timer (minutes)
                  </label>
                  <input
                    type="number"
                    min={10}
                    max={180}
                    value={pastExamDuration}
                    onChange={(e) => setPastExamDuration(Number(e.target.value) || 60)}
                    className="mt-1 w-full h-10 px-3 rounded-xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#F7F7F7] dark:bg-[#131F24] text-sm font-bold text-[#3C3C3C] dark:text-white"
                  />
                </div>
              </div>
            )}

            {/* Google Drive Browser */}
            <div className="rounded-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#F7F7F7] dark:bg-[#131F24] p-3.5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#3C3C3C] dark:text-white">
                  <Cloud className="w-4 h-4 text-[#1CB0F6]" />
                  <span>Google Drive Textbooks</span>
                </div>
                {driveToken ? (
                  <button
                    type="button"
                    onClick={handleDisconnectDrive}
                    className="text-xs font-extrabold text-[#777777] hover:text-[#FF4B4B] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Disconnect</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={driveLoading}
                    onClick={() => void handleConnectDrive()}
                    className="btn-3d btn-3d-blue h-9 px-3.5 rounded-xl font-display font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {driveLoading ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Cloud className="w-3.5 h-3.5" />
                    )}
                    <span>Connect Google Drive</span>
                  </button>
                )}
              </div>

              {driveToken ? (
                <>
                  {/* Breadcrumb & search */}
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex items-center gap-1 flex-wrap text-xs font-bold text-[#777777] dark:text-slate-400">
                      {folderStack.map((f, idx) => (
                        <span key={f.id} className="inline-flex items-center gap-1">
                          {idx > 0 && <ChevronRight className="w-3.5 h-3.5" />}
                          <button
                            type="button"
                            onClick={() => {
                              setDriveSearch('');
                              setFolderStack((prev) => prev.slice(0, idx + 1));
                            }}
                            className="hover:text-[#1CB0F6] cursor-pointer"
                          >
                            {f.name}
                          </button>
                        </span>
                      ))}
                    </div>
                    <div className="flex-1 min-w-[160px] flex items-center gap-1.5">
                      <div className="relative flex-1">
                        <Search className="w-3.5 h-3.5 text-[#777777] absolute left-2.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={driveSearch}
                          onChange={(e) => setDriveSearch(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && driveToken) {
                              void loadDriveFolder(driveToken, currentFolder.id, driveSearch);
                            }
                          }}
                          placeholder="Search PDFs in Drive..."
                          className="w-full h-8 pl-8 pr-2.5 rounded-lg border border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] text-xs font-semibold text-[#3C3C3C] dark:text-white focus:outline-none focus:border-[#1CB0F6]"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => void loadDriveFolder(driveToken, currentFolder.id, driveSearch)}
                        className="h-8 px-2.5 rounded-lg bg-white dark:bg-[#1B2B32] border border-[#E5E5E5] dark:border-[#2F4651] text-xs font-bold text-[#1CB0F6] cursor-pointer"
                      >
                        Find
                      </button>
                    </div>
                  </div>

                  {/* File list */}
                  <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
                    {driveLoading ? (
                      <div className="py-6 flex items-center justify-center gap-2 text-xs font-bold text-[#777777]">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Loading Drive folder…</span>
                      </div>
                    ) : driveItems.length === 0 ? (
                      <div className="py-5 text-center text-xs font-semibold text-[#777777] dark:text-slate-400">
                        No PDF textbooks found in this folder.
                      </div>
                    ) : (
                      driveItems.map((item) => {
                        const isFolder = item.mimeType === 'application/vnd.google-apps.folder';
                        const isSelected = selectedDriveFile?.id === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              if (isFolder) {
                                setDriveSearch('');
                                setFolderStack((prev) => [...prev, {id: item.id, name: item.name}]);
                              } else {
                                setLocalFile(null);
                                setSelectedDriveFile(item);
                              }
                            }}
                            className={`w-full p-2.5 rounded-xl border-2 text-left flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                              isSelected
                                ? 'border-[#1CB0F6] bg-[#DDF4FF] dark:bg-[#1CB0F6]/20'
                                : 'border-transparent bg-white dark:bg-[#1B2B32] hover:border-[#84D8FF]'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              {isFolder ? (
                                <Folder className="w-4 h-4 text-[#FF9600] shrink-0" />
                              ) : (
                                <FileText className="w-4 h-4 text-[#1CB0F6] shrink-0" />
                              )}
                              <span className="text-xs font-bold text-[#3C3C3C] dark:text-white truncate">
                                {item.name}
                              </span>
                            </div>
                            <span className="text-[10px] font-extrabold text-[#777777] dark:text-slate-400 shrink-0">
                              {isFolder ? 'Open' : formatBytes(item.size)}
                            </span>
                          </button>
                        );
                      })
                    )}
                  </div>
                </>
              ) : (
                <p className="text-xs font-semibold text-[#777777] dark:text-slate-400">
                  Connect Google Drive (read-only) to pick large Grade 9–12 textbook PDFs without re-uploading them manually.
                </p>
              )}
            </div>

            {/* Local fallback upload */}
            <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl border-2 border-dashed border-[#D4D4D4] dark:border-[#2F4651]">
              <div className="text-xs font-bold text-[#555555] dark:text-slate-300 truncate">
                {selectedDriveFile
                  ? `Selected from Drive: ${selectedDriveFile.name}`
                  : localFile
                    ? `Selected local file: ${localFile.name} (${formatBytes(String(localFile.size))})`
                    : 'Or upload a local PDF / TXT / CSV textbook (max 32 MB)'}
              </div>
              <label className="h-8 px-3 rounded-lg bg-[#EFEAFF] dark:bg-[#7B5CFF]/25 text-[#5E3FE0] dark:text-[#C5B7FF] text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer shrink-0">
                <Upload className="w-3.5 h-3.5" />
                <span>Local File</span>
                <input
                  type="file"
                  accept=".pdf,.txt,.csv"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0] ?? null;
                    if (f) {
                      setErrorMsg('');
                      if (f.size > 32 * 1024 * 1024) {
                        setErrorMsg('Local file exceeds the 32 MB limit. Split the PDF or compress it before importing.');
                        return;
                      }
                      setSelectedDriveFile(null);
                      setLocalFile(f);
                    }
                  }}
                />
              </label>
            </div>

            {importKind === 'textbook' ? (
              <label className="flex items-center gap-2 text-xs font-bold text-[#3C3C3C] dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeExam60}
                  onChange={(e) => setIncludeExam60(e.target.checked)}
                  className="w-4 h-4 accent-[#58CC02]"
                />
                <span>Also generate a full 60-question textbook-aligned Exam Room paper (3 batches of 20)</span>
              </label>
            ) : (
              <label className="flex items-center gap-2 text-xs font-bold text-[#3C3C3C] dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includePracticeCourse}
                  onChange={(e) => setIncludePracticeCourse(e.target.checked)}
                  className="w-4 h-4 accent-[#7B5CFF]"
                />
                <span>Also turn past exam topics into interactive Practice units on the Roadmap</span>
              </label>
            )}

            {importStep && (
              <div className="rounded-2xl bg-[#DDF4FF] dark:bg-[#1CB0F6]/15 border-2 border-[#84D8FF] dark:border-[#1CB0F6]/40 p-3.5 space-y-2">
                <div className="flex items-center justify-between text-xs font-extrabold text-[#0B5D86] dark:text-[#5FD0FF]">
                  <span className="inline-flex items-center gap-1.5">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    {importStep.label}
                  </span>
                  <span className="tabular-nums">{importStep.pct}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-white/70 dark:bg-[#131F24] overflow-hidden">
                  <div
                    className="h-full bg-[#1CB0F6] transition-all duration-300"
                    style={{width: `${importStep.pct}%`}}
                  />
                </div>
              </div>
            )}

            {importSummary && (
              <div className="rounded-2xl bg-[#EFFFE2] dark:bg-[#1A3312] border-2 border-[#89E219] p-3.5 text-xs font-bold text-[#2F7D00] dark:text-[#B8F280]">
                Live now: <strong>{importSummary.courseTitle}</strong>
                {importSummary.units > 0 && ` (${importSummary.units} Roadmap units)`}
                {importSummary.examQuestions > 0 &&
                  ` · ${importSummary.examQuestions} questions live in Exam Mode & Practice Mode`}
                .
              </div>
            )}

            <button
              type="button"
              disabled={busy || (!selectedDriveFile && !localFile)}
              onClick={() => void handleRunImport()}
              className={`btn-3d w-full h-12 rounded-2xl font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 ${
                importKind === 'past-exam' ? 'btn-3d-purple' : 'btn-3d-green'
              }`}
            >
              {busy ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              <span>
                {importKind === 'past-exam'
                  ? 'Convert Past Paper → Exam Mode & Practice'
                  : includeExam60
                    ? 'Generate Full Roadmap + 60 Exam Questions'
                    : 'Generate Full Roadmap'}
              </span>
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-extrabold text-[#777777] dark:text-slate-400">
                {mode === 'course' ? 'Course JSON Pack' : 'Exam JSON Pack'}
              </label>
              <button
                type="button"
                onClick={() =>
                  setJsonInput(mode === 'course' ? SAMPLE_COURSE_JSON : SAMPLE_EXAM_JSON)
                }
                className="text-xs font-extrabold text-[#1899D6] dark:text-[#5FD0FF] hover:underline cursor-pointer"
              >
                Load Sample Template
              </button>
            </div>
            <textarea
              rows={9}
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              placeholder={
                mode === 'course'
                  ? 'Paste a course JSON object to publish live to every student...'
                  : 'Paste an exam JSON object to publish live to the Exam Room...'
              }
              className="w-full p-3 rounded-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#F7F7F7] dark:bg-[#131F24] font-mono text-xs text-[#3C3C3C] dark:text-slate-100 focus:outline-none focus:border-[#58CC02]"
            />
            <button
              type="button"
              disabled={busy}
              onClick={() => void handlePublishJson()}
              className="btn-3d btn-3d-green w-full h-11 rounded-2xl font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              <span>{mode === 'course' ? 'Publish Course Live' : 'Publish Exam Live'}</span>
            </button>
          </div>
        )}

        {/* Existing custom items */}
        {mode !== 'drive' && (
          <div className="pt-2 border-t border-[#E5E5E5] dark:border-[#24363F] space-y-2">
            <div className="text-xs font-extrabold text-[#777777] dark:text-slate-400">
              Published {mode === 'course' ? 'Custom Courses' : 'Custom Exams'}
            </div>
            {(mode === 'course' ? customCourses : customExams).length === 0 ? (
              <p className="text-xs font-semibold text-[#777777] dark:text-slate-400">
                No custom {mode}s published yet.
              </p>
            ) : mode === 'course' ? (
              customCourses.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#F7F7F7] dark:bg-[#131F24]"
                >
                  <div className="min-w-0">
                    <div className="font-bold text-sm text-[#3C3C3C] dark:text-white truncate">
                      {c.shortTitle}
                    </div>
                    <div className="text-[11px] font-semibold text-[#777777] dark:text-slate-400">
                      {c.units.length} unit(s) · id: {c.id}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleDelete('course', c.id)}
                    className="w-8 h-8 rounded-lg hover:bg-[#FFDFE0] text-[#FF4B4B] flex items-center justify-center cursor-pointer"
                    aria-label="Delete course"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            ) : (
              customExams.map((ex) => (
                <div
                  key={ex.id}
                  className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#F7F7F7] dark:bg-[#131F24]"
                >
                  <div className="min-w-0">
                    <div className="font-bold text-sm text-[#3C3C3C] dark:text-white truncate">
                      {ex.title}
                    </div>
                    <div className="text-[11px] font-semibold text-[#777777] dark:text-slate-400">
                      Grade {ex.grade} · {ex.questions.length} question(s)
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleDelete('exam', ex.id)}
                    className="w-8 h-8 rounded-lg hover:bg-[#FFDFE0] text-[#FF4B4B] flex items-center justify-center cursor-pointer"
                    aria-label="Delete exam"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
