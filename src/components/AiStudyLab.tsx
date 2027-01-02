import {FormEvent, useEffect, useMemo, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {
  AlertCircle,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Globe,
  ImagePlus,
  Loader2,
  MessageSquare,
  Scale,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  X,
  Zap,
} from 'lucide-react';
import {COURSES} from '../data/curriculum';
import {PAST_EXAMS} from '../data/exams';
import {saveCustomCourse} from '../lib/communitySync';
import {Course, CurriculumUnit, ExamSet, GradeLevel, Lesson} from '../types';
import {Crown} from 'lucide-react';
import {
  AiCreditsState,
  consumeAiCredit,
  formatCreditsLabel,
  getAiCreditsState,
} from '../utils/aiCredits';
import {mergeCoursesById, mergeExamsById} from '../utils/merge';
import {AiOrbIcon} from './AiOrbIcon';

type LabTab = 'chat' | 'search' | 'docs' | 'decide';
type ChatModel = 'gemini-3.5-flash-lite' | 'gemini-helium';
type DocTask = 'summary' | 'extract' | 'quiz' | 'qa';
type DecideMode = 'answer-rubric' | 'question-router';

interface ChatSource {
  url: string;
  title?: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  sources?: ChatSource[];
  model?: string;
}

interface Persona {
  id: string;
  label: string;
  description: string;
  systemInstruction: string;
}

interface SearchCatalogItem {
  id: string;
  kind: 'lesson' | 'exam';
  title: string;
  subtitle: string;
  snippet: string;
  courseId?: string;
  lesson?: Lesson;
  unit?: CurriculumUnit;
  exam?: ExamSet;
}

interface NoulAnswer {
  type: 'noul';
  noul: number;
  confidence: number;
}

interface ChoiceAnswer {
  type: 'choice';
  choice: string;
  confidence: number;
  probabilities: Record<string, number>;
}

interface ScoreAnswer {
  type: 'score';
  score: number;
  confidence: number;
  legend: Record<string, string>;
  probabilities: Record<string, number>;
}

interface AnswerRubricResponse {
  mode: 'answer-rubric';
  answers: {
    is_correct?: NoulAnswer;
    rubric_score?: ScoreAnswer;
    next_step?: ChoiceAnswer;
  };
}

interface QuestionRouterResponse {
  mode: 'question-router';
  answers: {
    subject?: ChoiceAnswer;
    is_exam_relevant?: NoulAnswer;
    difficulty?: ScoreAnswer;
  };
}

interface AiStudyLabProps {
  uid: string | null;
  isAdmin?: boolean;
  isPlus?: boolean;
  customCourses: Course[];
  customExams: ExamSet[];
  onCoursePublished?: () => Promise<void>;
  onGoPlus?: () => void;
  onJumpToLesson: (courseId: string, lesson: Lesson, unit: CurriculumUnit) => void;
  onJumpToExam: () => void;
  onClose: () => void;
}

const PERSONAS: Persona[] = [
  {
    id: 'tutor',
    label: 'Exam Tutor',
    description: 'Step-by-step Grade 9–12 tutor',
    systemInstruction:
      'You are Nimo, a warm, encouraging study tutor for Ethiopian Grade 9-12 students following the New Curriculum. Give concise, crystal-clear explanations with step-by-step working and practical exam tips.',
  },
  {
    id: 'formula',
    label: 'Formula Coach',
    description: 'Derivations, units & quick checks',
    systemInstruction:
      'You are a sharp Math, Physics, and Chemistry formula coach. Always list the formula first, define every variable with SI units, show a short worked example, and highlight one common exam trap.',
  },
  {
    id: 'amharic',
    label: 'Amharic Bridge',
    description: 'English + Amharic (አማርኛ) cues',
    systemInstruction:
      'You help Ethiopian high school students master English exam terminology using brief Amharic (አማርኛ) hints for hard vocabulary and core ideas while keeping formulas and final definitions in clear English.',
  },
  {
    id: 'essay',
    label: 'Essay Reviewer',
    description: 'Structure, clarity & grammar',
    systemInstruction:
      'You review student paragraphs and short-answer responses. Give clear feedback on accuracy, thesis/clarity, grammar, and provide a concise improved sample version.',
  },
];

const QUICK_STARTERS = [
  'Explain Newton’s Second Law with a bus example',
  'How do I balance redox reactions quickly?',
  'Summarize elasticity of demand in 3 bullets',
  'Latest Ethiopian Grade 12 national exam format',
];

const NEXT_STEP_LABELS: Record<string, {label: string; color: string}> = {
  mastered: {label: 'Mastered — Move On', color: 'text-[#46A302] dark:text-[#89E219]'},
  minor_gap: {label: 'Minor Gap — Tighten Answer', color: 'text-[#1899D6] dark:text-[#5FD0FF]'},
  needs_review: {label: 'Needs Review — Re-read Lesson', color: 'text-[#D97706] dark:text-[#FFC800]'},
  off_topic: {label: 'Off Topic — Re-read Prompt', color: 'text-[#D93636] dark:text-[#FF8A8A]'},
};

const SUBJECT_LABELS: Record<string, string> = {
  biology: 'Biology',
  chemistry: 'Chemistry',
  economics: 'Economics',
  math: 'Mathematics',
  physics: 'Physics',
  other: 'General / Other',
};

const EXT_TO_MIME: Record<string, string> = {
  pdf: 'application/pdf',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  doc: 'application/msword',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  xls: 'application/vnd.ms-excel',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  ppt: 'application/vnd.ms-powerpoint',
  txt: 'text/plain',
  csv: 'text/csv',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
};

function chatStorageKey(uid: string | null) {
  return `kippy_study_lab_chat_${uid ?? 'guest'}`;
}

function loadChatHistory(uid: string | null): ChatMessage[] {
  try {
    const raw = localStorage.getItem(chatStorageKey(uid));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(-40) : [];
  } catch {
    return [];
  }
}

function saveChatHistory(uid: string | null, messages: ChatMessage[]) {
  try {
    localStorage.setItem(chatStorageKey(uid), JSON.stringify(messages.slice(-40)));
  } catch {
    // Ignore storage quota failures
  }
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const comma = result.indexOf(',');
      resolve(comma >= 0 ? result.slice(comma + 1) : result);
    };
    reader.onerror = () => reject(new Error('Could not read the selected file.'));
    reader.readAsDataURL(file);
  });
}

function compressQueryImage(file: File): Promise<{base64: string; mimeType: string; preview: string}> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read image.'));
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const maxSide = 768;
        let w = img.width;
        let h = img.height;
        if (w > maxSide || h > maxSide) {
          const scale = maxSide / Math.max(w, h);
          w = Math.round(w * scale);
          h = Math.round(h * scale);
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Image processing unavailable.'));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const out = canvas.toDataURL('image/jpeg', 0.8);
        const comma = out.indexOf(',');
        resolve({
          base64: comma >= 0 ? out.slice(comma + 1) : out,
          mimeType: 'image/jpeg',
          preview: out,
        });
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

function resolveMimeType(file: File): string {
  if (file.type && Object.values(EXT_TO_MIME).includes(file.type)) return file.type;
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  return EXT_TO_MIME[ext] ?? file.type;
}

const CORE_SUBJECTS = [
  'Biology',
  'Chemistry',
  'Economics',
  'English',
  'Geography',
  'History',
  'Mathematics',
  'Physics',
] as const;

export function AiStudyLab({
  uid,
  isAdmin = false,
  isPlus = false,
  customCourses,
  customExams,
  onCoursePublished,
  onGoPlus,
  onJumpToLesson,
  onJumpToExam,
  onClose,
}: AiStudyLabProps) {
  const [activeTab, setActiveTab] = useState<LabTab>('chat');

  // --- Tutor Chat state ---
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadChatHistory(uid));
  const [chatInput, setChatInput] = useState('');
  const [personaId, setPersonaId] = useState<string>(PERSONAS[0].id);
  const [model] = useState<ChatModel>('gemini-helium');
  const [useSearch, setUseSearch] = useState(false);
  const [chatBusy, setChatBusy] = useState(false);
  const [chatError, setChatError] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [credits, setCredits] = useState<AiCreditsState>(() => getAiCreditsState(uid, isPlus));
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setCredits(getAiCreditsState(uid, isPlus));
  }, [uid, isPlus]);

  // --- Smart Search state ---
  const [searchQuery, setSearchQuery] = useState('');
  const [searchImg, setSearchImg] = useState<{base64: string; mimeType: string; preview: string} | null>(null);
  const [searchResults, setSearchResults] = useState<Array<{item: SearchCatalogItem; score: number}>>([]);
  const [searchBusy, setSearchBusy] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [searchRan, setSearchRan] = useState(false);
  const searchImgInputRef = useRef<HTMLInputElement | null>(null);

  // --- Analyze Docs state ---
  const [docFile, setDocFile] = useState<{name: string; mimeType: string; base64: string; sizeLabel: string} | null>(null);
  const [docQuestion, setDocQuestion] = useState('');
  const [docTask, setDocTask] = useState<DocTask>('summary');
  const [docOutput, setDocOutput] = useState('');
  const [docOutputMeta, setDocOutputMeta] = useState<{fileName: string; task: DocTask} | null>(null);
  const [docBusy, setDocBusy] = useState(false);
  const [docError, setDocError] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const docInputRef = useRef<HTMLInputElement | null>(null);

  // --- Owner Publish to Roadmap state ---
  const [pubGrade, setPubGrade] = useState<GradeLevel>(9);
  const [pubSubject, setPubSubject] = useState<string>('Biology');
  const [pubUnitTitle, setPubUnitTitle] = useState('');
  const [pubBusy, setPubBusy] = useState(false);
  const [pubPublishing, setPubPublishing] = useState(false);
  const [pubDraftCourse, setPubDraftCourse] = useState<Course | null>(null);
  const [pubSuccessCourse, setPubSuccessCourse] = useState<Course | null>(null);
  const [pubError, setPubError] = useState('');

  // --- Score & Check state ---
  const [decideMode, setDecideMode] = useState<DecideMode>('answer-rubric');
  const [questionPrompt, setQuestionPrompt] = useState('');
  const [studentAnswer, setStudentAnswer] = useState('');
  const [referenceHint, setReferenceHint] = useState('');
  const [routerText, setRouterText] = useState('');
  const [decideResult, setDecideResult] = useState<AnswerRubricResponse | QuestionRouterResponse | null>(null);
  const [decideBusy, setDecideBusy] = useState(false);
  const [decideError, setDecideError] = useState('');

  useEffect(() => {
    saveChatHistory(uid, messages);
  }, [uid, messages]);

  useEffect(() => {
    if (activeTab === 'chat') {
      chatEndRef.current?.scrollIntoView({behavior: 'smooth'});
    }
  }, [messages, chatBusy, activeTab]);

  // Build searchable catalog (up to 60 lessons + exams to respect server limit)
  const catalog = useMemo<SearchCatalogItem[]>(() => {
    const items: SearchCatalogItem[] = [];
    const allExams = mergeExamsById(PAST_EXAMS, customExams);
    const allCourses = mergeCoursesById(COURSES, customCourses);

    for (const exam of allExams) {
      if (items.length >= 60) break;
      const samplePrompts = exam.questions
        .slice(0, 2)
        .map((q) => q.prompt)
        .join(' ');
      items.push({
        id: `exam:${exam.id}`,
        kind: 'exam',
        title: exam.title,
        subtitle: `Grade ${exam.grade} ${exam.subject} · ${exam.year}`,
        snippet: `${exam.title} Grade ${exam.grade} ${exam.subject} ${exam.year} ${samplePrompts}`.slice(0, 480),
        exam,
      });
    }

    for (const course of allCourses) {
      for (const unit of course.units) {
        for (const lesson of unit.lessons) {
          if (items.length >= 60) break;
          const firstConcept = lesson.steps.find((s) => s.type === 'concept');
          const conceptBody =
            firstConcept && firstConcept.type === 'concept'
              ? `${firstConcept.title} ${firstConcept.body}`
              : '';
          items.push({
            id: `lesson:${course.id}:${lesson.id}`,
            kind: 'lesson',
            title: lesson.title,
            subtitle: `Grade ${course.grade} ${course.subject} · Unit ${unit.unitNumber}`,
            snippet: `Grade ${course.grade} ${course.subject} ${unit.title} ${lesson.title} ${unit.guideSummary} ${conceptBody}`.slice(
              0,
              480,
            ),
            courseId: course.id,
            lesson,
            unit,
          });
        }
      }
    }
    return items;
  }, [customCourses, customExams]);

  const activePersona = PERSONAS.find((p) => p.id === personaId) ?? PERSONAS[0];

  const handleCopy = (id: string, text: string) => {
    void navigator.clipboard?.writeText(text);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
  };

  // --- Handlers: Tutor Chat ---
  const sendChatMessage = async (textOverride?: string) => {
    const text = (textOverride ?? chatInput).trim();
    if (!text || chatBusy) return;
    setChatError('');

    const check = consumeAiCredit(uid, isPlus);
    setCredits(check.credits);
    if (!check.allowed) {
      setChatError('You used all 10 free AI questions for today. Upgrade to Nimo Plus for unlimited chat!');
      return;
    }

    if (!textOverride) setChatInput('');

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setChatBusy(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          model: useSearch ? 'gemini-helium' : model,
          systemInstruction: activePersona.systemInstruction,
          useSearch,
          messages: nextHistory.slice(-24).map((m) => ({role: m.role, text: m.text})),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || `Request failed (${res.status}).`);
      }
      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: data.text || 'No response returned.',
        sources: Array.isArray(data.sources) ? data.sources : [],
        model: data.model,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setChatError(err instanceof Error ? err.message : 'Could not reach tutor service.');
    } finally {
      setChatBusy(false);
    }
  };

  const handleChatSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendChatMessage();
  };

  // --- Handlers: Smart Search ---
  const handlePickSearchImage = async (file: File | undefined) => {
    if (!file) return;
    setSearchError('');
    try {
      const compressed = await compressQueryImage(file);
      setSearchImg(compressed);
    } catch (err) {
      setSearchError(err instanceof Error ? err.message : 'Could not load image.');
    }
  };

  const handleRunSearch = async (e: FormEvent) => {
    e.preventDefault();
    if ((!searchQuery.trim() && !searchImg) || searchBusy) return;
    setSearchBusy(true);
    setSearchError('');
    setSearchRan(false);

    try {
      const res = await fetch('/api/ai/embed-search', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          query: searchQuery.trim(),
          imageBase64: searchImg?.base64,
          imageMimeType: searchImg?.mimeType,
          items: catalog.map((c) => ({id: c.id, text: c.snippet})),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || `Search failed (${res.status}).`);
      }
      const lookup = new Map(catalog.map((c) => [c.id, c]));
      const ranked = (Array.isArray(data.results) ? data.results : [])
        .map((r: {id: string; score: number}) => {
          const item = lookup.get(r.id);
          return item ? {item, score: Number(r.score || 0)} : null;
        })
        .filter(Boolean) as Array<{item: SearchCatalogItem; score: number}>;
      setSearchResults(ranked);
      setSearchRan(true);
    } catch (err) {
      setSearchError(err instanceof Error ? err.message : 'Smart search failed.');
    } finally {
      setSearchBusy(false);
    }
  };

  // --- Handlers: Analyze Docs ---
  const handleSelectDoc = async (file: File | undefined) => {
    if (!file) return;
    setDocError('');
    if (file.size > 10 * 1024 * 1024) {
      setDocError('File is larger than 10 MB. Please upload a smaller textbook excerpt or image.');
      return;
    }
    const mimeType = resolveMimeType(file);
    const allowed = new Set(Object.values(EXT_TO_MIME));
    if (!allowed.has(mimeType)) {
      setDocError('Unsupported format. Use PDF, Word (.docx/.doc), Excel, PowerPoint, TXT, CSV, or image.');
      return;
    }
    try {
      const base64 = await fileToBase64(file);
      const sizeKb = file.size / 1024;
      setDocFile({
        name: file.name,
        mimeType,
        base64,
        sizeLabel: sizeKb > 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(sizeKb))} KB`,
      });
      setDocOutput('');
      setDocOutputMeta(null);
      setPubDraftCourse(null);
      setPubSuccessCourse(null);
      setPubError('');
    } catch (err) {
      setDocError(err instanceof Error ? err.message : 'Could not read file.');
    }
  };

  const handleAnalyzeDoc = async (task: DocTask) => {
    if (!docFile || docBusy) return;
    if (task === 'qa' && !docQuestion.trim()) {
      setDocError('Enter a question about your uploaded file first.');
      return;
    }
    setDocTask(task);
    setDocBusy(true);
    setDocError('');

    try {
      const res = await fetch('/api/ai/analyze-doc', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          fileName: docFile.name,
          mimeType: docFile.mimeType,
          dataBase64: docFile.base64,
          task,
          question: task === 'qa' ? docQuestion.trim() : undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || `Analysis failed (${res.status}).`);
      }
      setDocOutput(data.analysis || 'No analysis returned.');
      setDocOutputMeta({fileName: docFile.name, task});
    } catch (err) {
      setDocError(err instanceof Error ? err.message : 'Document analysis failed.');
    } finally {
      setDocBusy(false);
    }
  };

  // --- Handlers: Owner Publish to Roadmap ---
  const handleGenerateCourse = async () => {
    if (!isAdmin || !uid || !docFile || pubBusy || pubPublishing) return;
    setPubBusy(true);
    setPubError('');
    setPubDraftCourse(null);
    setPubSuccessCourse(null);

    try {
      const res = await fetch('/api/ai/generate-course', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          fileName: docFile.name,
          mimeType: docFile.mimeType,
          dataBase64: docFile.base64,
          grade: pubGrade,
          subject: pubSubject,
          unitTitle: pubUnitTitle.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.course) {
        throw new Error(data?.error || `Could not generate roadmap unit (${res.status}).`);
      }
      setPubDraftCourse(data.course as Course);
    } catch (err) {
      setPubError(err instanceof Error ? err.message : 'Failed to generate roadmap unit.');
    } finally {
      setPubBusy(false);
    }
  };

  const handlePublishCourse = async () => {
    if (!isAdmin || !uid || !pubDraftCourse || pubPublishing) return;
    setPubPublishing(true);
    setPubError('');
    try {
      await saveCustomCourse(uid, pubDraftCourse);
      await onCoursePublished?.();
      setPubSuccessCourse(pubDraftCourse);
      setPubDraftCourse(null);
      setPubUnitTitle('');
    } catch (err) {
      setPubError(err instanceof Error ? err.message : 'Could not publish unit to Firestore.');
    } finally {
      setPubPublishing(false);
    }
  };

  // --- Handlers: Score & Check ---
  const handleRunDecide = async (e: FormEvent) => {
    e.preventDefault();
    if (decideBusy) return;
    setDecideError('');
    setDecideResult(null);

    const payload =
      decideMode === 'answer-rubric'
        ? {
            mode: 'answer-rubric' as const,
            questionPrompt: questionPrompt.trim(),
            studentAnswer: studentAnswer.trim(),
            referenceHint: referenceHint.trim() || undefined,
          }
        : {
            mode: 'question-router' as const,
            text: routerText.trim(),
          };

    if (decideMode === 'answer-rubric' && (!payload.questionPrompt || !payload.studentAnswer)) {
      setDecideError('Enter both the exam question and your answer.');
      return;
    }
    if (decideMode === 'question-router' && !payload.text) {
      setDecideError('Paste a study question or note to sort and rate.');
      return;
    }

    setDecideBusy(true);
    try {
      const res = await fetch('/api/ai/decide', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || `Scoring failed (${res.status}).`);
      }
      setDecideResult(data as AnswerRubricResponse | QuestionRouterResponse);
    } catch (err) {
      setDecideError(err instanceof Error ? err.message : 'Could not score input.');
    } finally {
      setDecideBusy(false);
    }
  };

  const tabs: {id: LabTab; label: string; icon: typeof MessageSquare}[] = [
    {id: 'chat', label: 'Tutor Chat', icon: MessageSquare},
    {id: 'search', label: 'Smart Search', icon: Search},
    {id: 'docs', label: 'Analyze Docs', icon: FileText},
    {id: 'decide', label: 'Score & Check', icon: Scale},
  ];

  return (
    <motion.div
      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{y: 36, opacity: 0, scale: 0.98}}
        animate={{y: 0, opacity: 1, scale: 1}}
        exit={{y: 28, opacity: 0, scale: 0.98}}
        transition={{type: 'spring', stiffness: 320, damping: 28}}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl h-[92vh] sm:h-[86vh] bg-white dark:bg-[#131F24] rounded-t-3xl sm:rounded-3xl border-t-2 sm:border-2 border-[#E5E5E5] dark:border-[#2F4651] flex flex-col overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="px-4 sm:px-6 pt-4 pb-3 border-b-2 border-[#E5E5E5] dark:border-[#24363F] bg-gradient-to-r from-[#F0F9FF] via-white to-[#F3F0FF] dark:from-[#162730] dark:via-[#131F24] dark:to-[#1E1A33] shrink-0">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <AiOrbIcon size={44} thinking={chatBusy} />
              <div className="min-w-0">
                <h2 className="font-display font-bold text-xl text-[#1F2937] dark:text-white leading-tight truncate">
                  Nimo AI Study Lab
                </h2>
                <p className="text-xs font-semibold text-[#6B7280] dark:text-slate-400 truncate">
                  {formatCreditsLabel(credits)} · Ask, search, analyze notes & check answers
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-10 h-10 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 flex items-center justify-center text-[#777777] dark:text-slate-300 cursor-pointer shrink-0"
              aria-label="Close Study Lab"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 4-Tab Bar */}
          <div className="mt-3.5 flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {tabs.map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 h-9 rounded-xl text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer border-2 transition-colors ${
                    active
                      ? 'bg-[#7B5CFF] border-[#5E3FE0] text-white shadow-[0_2px_0_#5E3FE0]'
                      : 'bg-white dark:bg-[#1B2B32] border-[#E5E5E5] dark:border-[#2F4651] text-[#555555] dark:text-slate-300 hover:bg-[#F7F7F7] dark:hover:bg-[#24363F]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
          <AnimatePresence mode="wait">
            {/* ======================= TAB 1: TUTOR CHAT ======================= */}
            {activeTab === 'chat' && (
              <motion.div
                key="chat"
                initial={{opacity: 0, y: 8}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -6}}
                transition={{duration: 0.16}}
                className="flex-1 min-h-0 flex flex-col"
              >
                {/* Controls Strip */}
                <div className="px-4 sm:px-6 py-2.5 border-b border-[#E5E5E5] dark:border-[#24363F] bg-[#FAFAFA] dark:bg-[#18262C] flex flex-wrap items-center justify-between gap-2 shrink-0">
                  <div className="flex items-center gap-1.5 overflow-x-auto">
                    {PERSONAS.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setPersonaId(p.id)}
                        title={p.description}
                        className={`px-2.5 h-7 rounded-lg text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                          personaId === p.id
                            ? 'bg-[#DDF4FF] dark:bg-[#1CB0F6]/20 border-[#1CB0F6] text-[#1899D6] dark:text-[#5FD0FF]'
                            : 'bg-white dark:bg-[#131F24] border-[#E5E5E5] dark:border-[#2F4651] text-[#666666] dark:text-slate-400'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setUseSearch((v) => !v)}
                      className={`inline-flex items-center gap-1 px-2.5 h-7 rounded-lg text-[11px] font-extrabold cursor-pointer border transition-colors whitespace-nowrap ${
                        useSearch
                          ? 'bg-[#EFFFE2] dark:bg-[#1B3312] border-[#58CC02] text-[#46A302] dark:text-[#89E219]'
                          : 'bg-white dark:bg-[#131F24] border-[#E5E5E5] dark:border-[#2F4651] text-[#666666] dark:text-slate-400'
                      }`}
                      title="Ground answers with live Google Search citations"
                    >
                      <Globe className="w-3 h-3" />
                      <span>Web Search {useSearch ? 'On' : 'Off'}</span>
                    </button>

                    {messages.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setMessages([]);
                          setChatError('');
                        }}
                        className="w-7 h-7 rounded-lg hover:bg-[#FFDFE0] dark:hover:bg-[#3A191B] text-[#777777] hover:text-[#D93636] flex items-center justify-center cursor-pointer"
                        aria-label="Clear chat history"
                        title="Clear chat"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Messages Scroll Area */}
                <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 space-y-4">
                  {messages.length === 0 ? (
                    <div className="max-w-lg mx-auto pt-4 text-center">
                      <div className="flex justify-center mb-3">
                        <AiOrbIcon size={76} />
                      </div>
                      <h3 className="font-display font-bold text-xl text-[#1F2937] dark:text-white">
                        How can I help you learn today?
                      </h3>
                      <p className="text-xs font-semibold text-[#6B7280] dark:text-slate-400 mt-1">
                        {activePersona.label} mode · Clear, simple answers for Grades 9–12.
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-5">
                        {QUICK_STARTERS.map((starter) => (
                          <button
                            key={starter}
                            type="button"
                            onClick={() => {
                              if (starter.toLowerCase().includes('latest')) {
                                setUseSearch(true);
                              }
                              void sendChatMessage(starter);
                            }}
                            className="p-3 rounded-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#FAFAFA] dark:bg-[#1B2B32] hover:border-[#1CB0F6] text-left text-xs font-bold text-[#3C3C3C] dark:text-slate-200 cursor-pointer transition-colors"
                          >
                            {starter}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    messages.map((m) => (
                      <div
                        key={m.id}
                        className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[88%] sm:max-w-[78%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                            m.role === 'user'
                              ? 'bg-[#1CB0F6] text-white font-semibold rounded-br-sm'
                              : 'bg-[#F4F6F8] dark:bg-[#1B2B32] border border-[#E5E5E5] dark:border-[#2F4651] text-[#3C3C3C] dark:text-slate-100 rounded-bl-sm'
                          }`}
                        >
                          <div className="space-y-1.5 break-words font-medium">
                            {m.role === 'user'
                              ? m.text
                              : m.text.split('\n').map((line, lineIdx) => {
                                  const t = line.trim();
                                  if (!t) return <div key={lineIdx} className="h-1.5" />;
                                  const isBullet = /^[-*•]\s+/.test(t);
                                  const bodyText = isBullet ? t.replace(/^[-*•]\s+/, '') : t;
                                  const parts = bodyText.split(/(\*\*[^*]+\*\*)/g).map((seg, i) =>
                                    seg.startsWith('**') && seg.endsWith('**') ? (
                                      <strong key={i} className="font-extrabold text-[#111827] dark:text-white">
                                        {seg.slice(2, -2)}
                                      </strong>
                                    ) : (
                                      <span key={i}>{seg}</span>
                                    ),
                                  );
                                  return isBullet ? (
                                    <div key={lineIdx} className="flex items-start gap-2 pl-1">
                                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#38BDF8] shrink-0" />
                                      <p>{parts}</p>
                                    </div>
                                  ) : (
                                    <p key={lineIdx}>{parts}</p>
                                  );
                                })}
                          </div>

                          {m.role === 'assistant' && (
                            <div className="mt-2 pt-2 border-t border-[#E5E5E5] dark:border-[#2F4651] flex items-center justify-between gap-2 text-[10px] font-bold text-[#777777] dark:text-slate-400">
                              <span>
                                {m.model === 'gemini-3.5-flash-lite' ? 'Flash Lite' : 'Helium'}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleCopy(m.id, m.text)}
                                className="inline-flex items-center gap-1 hover:text-[#3C3C3C] dark:hover:text-white cursor-pointer"
                              >
                                {copiedId === m.id ? (
                                  <>
                                    <Check className="w-3 h-3 text-[#58CC02]" />
                                    <span>Copied</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    <span>Copy</span>
                                  </>
                                )}
                              </button>
                            </div>
                          )}

                          {m.sources && m.sources.length > 0 && (
                            <div className="mt-2.5 pt-2 border-t border-[#E5E5E5] dark:border-[#2F4651]">
                              <div className="text-[10px] font-extrabold uppercase tracking-wide text-[#1899D6] dark:text-[#5FD0FF] mb-1.5 flex items-center gap-1">
                                <Globe className="w-3 h-3" />
                                <span>Sources</span>
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {m.sources.map((src) => (
                                  <a
                                    key={src.url}
                                    href={src.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] text-[11px] font-bold text-[#1899D6] dark:text-[#5FD0FF] hover:underline max-w-full"
                                  >
                                    <span className="truncate max-w-[200px]">
                                      {src.title || src.url.replace(/^https?:\/\//, '')}
                                    </span>
                                    <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                                  </a>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  )}

                  {chatBusy && (
                    <div className="flex justify-start">
                      <div className="px-4 py-2.5 rounded-2xl bg-[#F4F6F8] dark:bg-[#1B2B32] border border-[#E5E5E5] dark:border-[#2F4651] inline-flex items-center gap-2.5 text-xs font-bold text-[#6B7280] dark:text-slate-300">
                        <AiOrbIcon size={24} thinking />
                        <span>{useSearch ? 'Searching web & thinking…' : 'Thinking clearly…'}</span>
                      </div>
                    </div>
                  )}

                  {chatError && (
                    <div className="p-3 rounded-2xl bg-[#FFDFE0] dark:bg-[#3A191B] border border-[#FF4B4B]/40 text-xs font-bold text-[#C62828] dark:text-[#FF9E9E] space-y-2">
                      <div className="flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{chatError}</span>
                      </div>
                      {!isPlus && credits.remaining <= 0 && onGoPlus && (
                        <button
                          type="button"
                          onClick={onGoPlus}
                          className="btn-3d btn-3d-purple px-3.5 h-8 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Crown className="w-3.5 h-3.5" />
                          <span>Upgrade to Plus for Unlimited</span>
                        </button>
                      )}
                    </div>
                  )}

                  <div ref={chatEndRef} />
                </div>

                {/* Chat Composer */}
                <form
                  onSubmit={handleChatSubmit}
                  className="p-3 sm:px-6 sm:py-3.5 border-t-2 border-[#E5E5E5] dark:border-[#24363F] bg-white dark:bg-[#131F24] flex items-end gap-2 shrink-0"
                >
                  <textarea
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        void sendChatMessage();
                      }
                    }}
                    rows={1}
                    placeholder="Ask a math problem, concept, or exam question…"
                    className="flex-1 min-h-[44px] max-h-28 resize-none rounded-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#FAFAFA] dark:bg-[#1B2B32] px-4 py-2.5 text-sm font-semibold text-[#3C3C3C] dark:text-white placeholder:text-[#999999] focus:outline-none focus:border-[#7B5CFF]"
                  />
                  <button
                    type="submit"
                    disabled={chatBusy || !chatInput.trim()}
                    className="btn-3d btn-3d-purple h-11 px-4 rounded-2xl inline-flex items-center justify-center gap-1.5 font-display font-bold text-sm cursor-pointer disabled:opacity-50 shrink-0"
                    aria-label="Send message"
                  >
                    <Send className="w-4 h-4" />
                    <span className="hidden sm:inline">Send</span>
                  </button>
                </form>
              </motion.div>
            )}

            {/* ======================= TAB 2: SMART SEARCH ======================= */}
            {activeTab === 'search' && (
              <motion.div
                key="search"
                initial={{opacity: 0, y: 8}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -6}}
                transition={{duration: 0.16}}
                className="flex-1 overflow-y-auto px-4 sm:px-6 py-5"
              >
                <div className="max-w-2xl mx-auto">
                  <h3 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white">
                    Semantic Lesson & Exam Search
                  </h3>
                  <p className="text-xs font-semibold text-[#777777] dark:text-slate-400 mt-0.5 mb-4">
                    Search by meaning across {catalog.length} lessons and past exams — or upload a photo of a homework problem to match the closest topic.
                  </p>

                  <form onSubmit={handleRunSearch} className="space-y-3">
                    <div className="flex items-center gap-2">
                      <div className="relative flex-1">
                        <Search className="w-4 h-4 text-[#999999] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="e.g. “projectile motion max height” or “how cells divide”"
                          className="w-full h-12 pl-10 pr-4 rounded-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#FAFAFA] dark:bg-[#1B2B32] text-sm font-semibold text-[#3C3C3C] dark:text-white focus:outline-none focus:border-[#1CB0F6]"
                        />
                      </div>

                      <input
                        ref={searchImgInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => void handlePickSearchImage(e.target.files?.[0])}
                      />
                      <button
                        type="button"
                        onClick={() => searchImgInputRef.current?.click()}
                        className="btn-3d btn-3d-white h-12 px-3.5 rounded-2xl inline-flex items-center gap-1.5 text-xs font-bold cursor-pointer shrink-0"
                        title="Match using a photo"
                      >
                        <ImagePlus className="w-4 h-4" />
                        <span className="hidden sm:inline">Photo</span>
                      </button>

                      <button
                        type="submit"
                        disabled={searchBusy || (!searchQuery.trim() && !searchImg)}
                        className="btn-3d btn-3d-blue h-12 px-5 rounded-2xl font-display font-bold text-sm cursor-pointer disabled:opacity-50 shrink-0"
                      >
                        {searchBusy ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Match'}
                      </button>
                    </div>

                    {searchImg && (
                      <div className="inline-flex items-center gap-2.5 p-2 pr-3 rounded-2xl bg-[#EEF9FF] dark:bg-[#132A36] border border-[#1CB0F6]/50">
                        <img
                          src={searchImg.preview}
                          alt="Query preview"
                          className="w-11 h-11 rounded-xl object-cover"
                        />
                        <span className="text-xs font-bold text-[#1899D6] dark:text-[#5FD0FF]">
                          Image attached for visual match
                        </span>
                        <button
                          type="button"
                          onClick={() => setSearchImg(null)}
                          className="w-6 h-6 rounded-lg hover:bg-black/10 flex items-center justify-center cursor-pointer"
                          aria-label="Remove image"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </form>

                  {searchError && (
                    <div className="mt-4 p-3 rounded-2xl bg-[#FFDFE0] dark:bg-[#3A191B] border border-[#FF4B4B]/40 text-xs font-bold text-[#C62828] dark:text-[#FF9E9E] flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{searchError}</span>
                    </div>
                  )}

                  {searchRan && searchResults.length === 0 && !searchError && (
                    <div className="mt-6 p-6 rounded-2xl border-2 border-dashed border-[#E5E5E5] dark:border-[#2F4651] text-center text-xs font-bold text-[#777777]">
                      No matches found. Try rephrasing your query.
                    </div>
                  )}

                  {searchResults.length > 0 && (
                    <div className="mt-5 space-y-2.5">
                      {searchResults.map(({item, score}) => {
                        const pct = Math.max(0, Math.min(100, Math.round(score * 100)));
                        return (
                          <div
                            key={item.id}
                            className="p-4 rounded-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] flex items-center justify-between gap-4"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2 text-[11px] font-extrabold text-[#777777] dark:text-slate-400">
                                {item.kind === 'exam' ? (
                                  <FileText className="w-3.5 h-3.5 text-[#7B5CFF] shrink-0" />
                                ) : (
                                  <BookOpen className="w-3.5 h-3.5 text-[#58CC02] shrink-0" />
                                )}
                                <span className="truncate">{item.subtitle}</span>
                              </div>
                              <div className="font-display font-bold text-base text-[#3C3C3C] dark:text-white mt-0.5 truncate">
                                {item.title}
                              </div>
                              <div className="mt-2 flex items-center gap-2.5">
                                <div className="flex-1 max-w-[160px] h-2 bg-[#E5E5E5] dark:bg-[#24363F] rounded-full overflow-hidden">
                                  <div
                                    className={`h-full rounded-full ${
                                      pct >= 70
                                        ? 'bg-[#58CC02]'
                                        : pct >= 50
                                          ? 'bg-[#1CB0F6]'
                                          : 'bg-[#FFC800]'
                                    }`}
                                    style={{width: `${pct}%`}}
                                  />
                                </div>
                                <span className="text-[11px] font-extrabold text-[#777777] dark:text-slate-300 tabular-nums">
                                  {pct}% match
                                </span>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                if (item.kind === 'lesson' && item.courseId && item.lesson && item.unit) {
                                  onJumpToLesson(item.courseId, item.lesson, item.unit);
                                } else {
                                  onJumpToExam();
                                }
                              }}
                              className={`btn-3d h-9 px-3.5 rounded-xl font-display font-bold text-xs whitespace-nowrap shrink-0 cursor-pointer ${
                                item.kind === 'exam' ? 'btn-3d-purple' : 'btn-3d-green'
                              }`}
                            >
                              {item.kind === 'exam' ? 'Open Exam' : 'Open Lesson'}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* ======================= TAB 3: ANALYZE DOCS ======================= */}
            {activeTab === 'docs' && (
              <motion.div
                key="docs"
                initial={{opacity: 0, y: 8}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -6}}
                transition={{duration: 0.16}}
                className="flex-1 overflow-y-auto px-4 sm:px-6 py-5"
              >
                <div className="max-w-2xl mx-auto space-y-4">
                  <div>
                    <h3 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white">
                      Analyze Notes, Textbooks & Slides
                    </h3>
                    <p className="text-xs font-semibold text-[#777777] dark:text-slate-400 mt-0.5">
                      Upload a PDF, Word, Excel, PowerPoint, TXT, CSV, or image (max 10 MB) to summarize, extract formulas, or generate practice MCQs.
                    </p>
                  </div>

                  {/* Dropzone */}
                  <input
                    ref={docInputRef}
                    type="file"
                    accept=".pdf,.docx,.doc,.xlsx,.xls,.pptx,.ppt,.txt,.csv,image/png,image/jpeg,image/webp"
                    className="hidden"
                    onChange={(e) => void handleSelectDoc(e.target.files?.[0])}
                  />

                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setDragActive(true);
                    }}
                    onDragLeave={() => setDragActive(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setDragActive(false);
                      void handleSelectDoc(e.dataTransfer.files?.[0]);
                    }}
                    onClick={() => !docFile && docInputRef.current?.click()}
                    className={`rounded-3xl border-2 border-dashed p-5 text-center transition-colors ${
                      docFile
                        ? 'border-[#58CC02] bg-[#F4FFE9] dark:bg-[#182B22]'
                        : dragActive
                          ? 'border-[#7B5CFF] bg-[#F3F0FF] dark:bg-[#241E3E] cursor-pointer'
                          : 'border-[#D4D4D4] dark:border-[#2F4651] bg-[#FAFAFA] dark:bg-[#1B2B32] hover:border-[#1CB0F6] cursor-pointer'
                    }`}
                  >
                    {docFile ? (
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-11 h-11 rounded-2xl bg-[#58CC02] text-white flex items-center justify-center shrink-0">
                            <FileText className="w-5 h-5" />
                          </div>
                          <div className="text-left min-w-0">
                            <div className="font-display font-bold text-sm text-[#3C3C3C] dark:text-white truncate">
                              {docFile.name}
                            </div>
                            <div className="text-xs font-bold text-[#777777] dark:text-slate-400">
                              {docFile.sizeLabel} · Ready to analyze
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => docInputRef.current?.click()}
                            className="btn-3d btn-3d-white h-9 px-3 rounded-xl text-xs font-bold cursor-pointer"
                          >
                            Replace
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setDocFile(null);
                              setDocOutput('');
                              setDocOutputMeta(null);
                              setPubDraftCourse(null);
                              setPubSuccessCourse(null);
                              setPubError('');
                            }}
                            className="w-9 h-9 rounded-xl bg-white dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651] flex items-center justify-center text-[#777777] hover:text-[#D93636] cursor-pointer"
                            aria-label="Remove file"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="py-3">
                        <Upload className="w-8 h-8 text-[#1CB0F6] mx-auto mb-2" />
                        <div className="font-display font-bold text-base text-[#3C3C3C] dark:text-white">
                          Tap or drop a study file here
                        </div>
                        <div className="text-xs font-semibold text-[#777777] dark:text-slate-400 mt-1">
                          PDF, DOCX, XLSX, PPTX, TXT, CSV, PNG, JPG, WEBP
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  {docFile && (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <button
                          type="button"
                          disabled={docBusy}
                          onClick={() => void handleAnalyzeDoc('summary')}
                          className="btn-3d btn-3d-green h-11 rounded-2xl font-display font-bold text-xs cursor-pointer disabled:opacity-50"
                        >
                          Summarize Key Points
                        </button>
                        <button
                          type="button"
                          disabled={docBusy}
                          onClick={() => void handleAnalyzeDoc('extract')}
                          className="btn-3d btn-3d-blue h-11 rounded-2xl font-display font-bold text-xs cursor-pointer disabled:opacity-50"
                        >
                          Extract Formulas & Facts
                        </button>
                        <button
                          type="button"
                          disabled={docBusy}
                          onClick={() => void handleAnalyzeDoc('quiz')}
                          className="btn-3d btn-3d-purple h-11 rounded-2xl font-display font-bold text-xs cursor-pointer disabled:opacity-50"
                        >
                          5 Practice MCQs
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={docQuestion}
                          onChange={(e) => setDocQuestion(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              void handleAnalyzeDoc('qa');
                            }
                          }}
                          placeholder="Or ask a specific question about this document…"
                          className="flex-1 h-11 px-4 rounded-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-white dark:bg-[#1B2B32] text-sm font-semibold text-[#3C3C3C] dark:text-white focus:outline-none focus:border-[#7B5CFF]"
                        />
                        <button
                          type="button"
                          disabled={docBusy || !docQuestion.trim()}
                          onClick={() => void handleAnalyzeDoc('qa')}
                          className="btn-3d btn-3d-gold h-11 px-4 rounded-2xl font-display font-bold text-xs cursor-pointer disabled:opacity-50 whitespace-nowrap"
                        >
                          Ask File
                        </button>
                      </div>
                    </div>
                  )}

                  {docBusy && (
                    <div className="p-5 rounded-2xl bg-[#F4F6F8] dark:bg-[#1B2B32] border border-[#E5E5E5] dark:border-[#2F4651] flex items-center justify-center gap-2.5 text-sm font-bold text-[#777777] dark:text-slate-300">
                      <Loader2 className="w-5 h-5 animate-spin text-[#7B5CFF]" />
                      <span>Reading “{docFile?.name}”…</span>
                    </div>
                  )}

                  {docError && (
                    <div className="p-3 rounded-2xl bg-[#FFDFE0] dark:bg-[#3A191B] border border-[#FF4B4B]/40 text-xs font-bold text-[#C62828] dark:text-[#FF9E9E] flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{docError}</span>
                    </div>
                  )}

                  {docOutput && docOutputMeta && (
                    <div className="rounded-3xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#FAFAFA] dark:bg-[#1B2B32] p-5">
                      <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#E5E5E5] dark:border-[#2F4651]">
                        <div className="text-xs font-extrabold text-[#1899D6] dark:text-[#5FD0FF] truncate">
                          {docOutputMeta.task === 'summary'
                            ? 'Summary'
                            : docOutputMeta.task === 'extract'
                              ? 'Extracted Study Data'
                              : docOutputMeta.task === 'quiz'
                                ? 'Practice Quiz'
                                : 'Answer from File'}{' '}
                          · {docOutputMeta.fileName}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy('doc-out', docOutput)}
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#777777] dark:text-slate-300 hover:text-[#3C3C3C] dark:hover:text-white cursor-pointer shrink-0"
                        >
                          {copiedId === 'doc-out' ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#58CC02]" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                      <div className="text-sm font-medium text-[#3C3C3C] dark:text-slate-100 whitespace-pre-wrap leading-relaxed break-words">
                        {docOutput}
                      </div>
                    </div>
                  )}

                  {/* Owner-Only: Publish Uploaded Textbook directly to Student Roadmap */}
                  {isAdmin && uid && docFile && (
                    <div className="rounded-3xl border-2 border-[#58CC02]/40 bg-[#F2FBE9] dark:bg-[#17281B] p-5 space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-2xl bg-[#58CC02] text-white flex items-center justify-center shrink-0">
                            <ShieldCheck className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="font-display font-bold text-sm text-[#2A5C00] dark:text-[#A4F066]">
                              Owner · Publish to Roadmap
                            </div>
                            <div className="text-xs font-semibold text-[#4B7526] dark:text-[#8CC460]">
                              Turn “{docFile.name}” into a live interactive unit for all students.
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <label className="block space-y-1">
                          <span className="text-[11px] font-extrabold text-[#4B7526] dark:text-[#9FD672]">
                            Grade
                          </span>
                          <select
                            value={pubGrade}
                            onChange={(e) => setPubGrade(Number(e.target.value) as GradeLevel)}
                            disabled={pubBusy || pubPublishing}
                            className="w-full h-10 px-3 rounded-xl border-2 border-[#CBE6B3] dark:border-[#2E4F33] bg-white dark:bg-[#131F24] text-sm font-bold text-[#3C3C3C] dark:text-white focus:outline-none focus:border-[#58CC02]"
                          >
                            <option value={9}>Grade 9</option>
                            <option value={10}>Grade 10</option>
                            <option value={11}>Grade 11</option>
                            <option value={12}>Grade 12</option>
                          </select>
                        </label>

                        <label className="block space-y-1">
                          <span className="text-[11px] font-extrabold text-[#4B7526] dark:text-[#9FD672]">
                            Subject
                          </span>
                          <select
                            value={pubSubject}
                            onChange={(e) => setPubSubject(e.target.value)}
                            disabled={pubBusy || pubPublishing}
                            className="w-full h-10 px-3 rounded-xl border-2 border-[#CBE6B3] dark:border-[#2E4F33] bg-white dark:bg-[#131F24] text-sm font-bold text-[#3C3C3C] dark:text-white focus:outline-none focus:border-[#58CC02]"
                          >
                            {CORE_SUBJECTS.map((subj) => (
                              <option key={subj} value={subj}>
                                {subj}
                              </option>
                            ))}
                          </select>
                        </label>

                        <label className="block space-y-1">
                          <span className="text-[11px] font-extrabold text-[#4B7526] dark:text-[#9FD672]">
                            Unit Title (optional)
                          </span>
                          <input
                            type="text"
                            value={pubUnitTitle}
                            onChange={(e) => setPubUnitTitle(e.target.value)}
                            disabled={pubBusy || pubPublishing}
                            placeholder="Auto from textbook"
                            className="w-full h-10 px-3 rounded-xl border-2 border-[#CBE6B3] dark:border-[#2E4F33] bg-white dark:bg-[#131F24] text-sm font-semibold text-[#3C3C3C] dark:text-white focus:outline-none focus:border-[#58CC02]"
                          />
                        </label>
                      </div>

                      {!pubDraftCourse && (
                        <button
                          type="button"
                          disabled={pubBusy || pubPublishing}
                          onClick={() => void handleGenerateCourse()}
                          className="btn-3d btn-3d-green w-full h-11 rounded-2xl font-display font-bold text-sm cursor-pointer disabled:opacity-60 inline-flex items-center justify-center gap-2"
                        >
                          {pubBusy ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              <span>Extracting Interactive Unit & Lessons…</span>
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-4 h-4" />
                              <span>Generate Roadmap Unit</span>
                            </>
                          )}
                        </button>
                      )}

                      {pubError && (
                        <div className="p-3 rounded-2xl bg-[#FFDFE0] dark:bg-[#3A191B] border border-[#FF4B4B]/40 text-xs font-bold text-[#C62828] dark:text-[#FF9E9E] flex items-start gap-2">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>{pubError}</span>
                        </div>
                      )}

                      {pubDraftCourse && pubDraftCourse.units[0] && (
                        <div className="rounded-2xl border-2 border-[#58CC02]/40 bg-white dark:bg-[#131F24] p-4 space-y-3">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="text-[11px] font-extrabold uppercase tracking-wide text-[#58CC02]">
                                Ready to Publish · Grade {pubDraftCourse.grade} {pubDraftCourse.subject}
                              </div>
                              <div className="font-display font-bold text-base text-[#3C3C3C] dark:text-white truncate">
                                {pubDraftCourse.units[0].title}
                              </div>
                              <div className="text-xs font-semibold text-[#777777] dark:text-slate-400">
                                {pubDraftCourse.units[0].subtitle}
                              </div>
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            {pubDraftCourse.units[0].lessons.map((lesson, idx) => (
                              <div
                                key={lesson.id}
                                className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F4F6F8] dark:bg-[#1B2B32] text-xs font-bold text-[#3C3C3C] dark:text-slate-100"
                              >
                                <span className="truncate">
                                  {idx + 1}. {lesson.title}
                                </span>
                                <span className="text-[#777777] dark:text-slate-400 whitespace-nowrap shrink-0">
                                  {lesson.steps.length} steps · +{lesson.xp} XP
                                </span>
                              </div>
                            ))}
                          </div>

                          <div className="flex items-center gap-2.5 pt-1">
                            <button
                              type="button"
                              disabled={pubPublishing}
                              onClick={() => setPubDraftCourse(null)}
                              className="btn-3d btn-3d-white h-10 px-4 rounded-xl text-xs font-bold cursor-pointer disabled:opacity-50"
                            >
                              Discard
                            </button>
                            <button
                              type="button"
                              disabled={pubPublishing}
                              onClick={() => void handlePublishCourse()}
                              className="btn-3d btn-3d-green flex-1 h-10 px-4 rounded-xl font-display font-bold text-xs cursor-pointer disabled:opacity-60 inline-flex items-center justify-center gap-2"
                            >
                              {pubPublishing ? (
                                <>
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                  <span>Publishing Live…</span>
                                </>
                              ) : (
                                <>
                                  <Check className="w-4 h-4" />
                                  <span>Confirm & Publish Live</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      )}

                      {pubSuccessCourse && pubSuccessCourse.units[0]?.lessons[0] && (
                        <div className="rounded-2xl border-2 border-[#58CC02] bg-white dark:bg-[#131F24] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="flex items-start gap-2.5 min-w-0">
                            <div className="w-8 h-8 rounded-xl bg-[#58CC02] text-white flex items-center justify-center shrink-0">
                              <Check className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="font-display font-bold text-sm text-[#2A5C00] dark:text-[#A4F066]">
                                Published to Live Roadmap!
                              </div>
                              <div className="text-xs font-semibold text-[#777777] dark:text-slate-400 truncate">
                                {pubSuccessCourse.shortTitle} · {pubSuccessCourse.units[0].lessons.length} lessons live for all students.
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              onJumpToLesson(
                                pubSuccessCourse.id,
                                pubSuccessCourse.units[0].lessons[0],
                                pubSuccessCourse.units[0],
                              )
                            }
                            className="btn-3d btn-3d-blue h-9 px-4 rounded-xl font-display font-bold text-xs cursor-pointer whitespace-nowrap shrink-0"
                          >
                            Open First Lesson
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* ======================= TAB 4: SCORE & CHECK ======================= */}
            {activeTab === 'decide' && (
              <motion.div
                key="decide"
                initial={{opacity: 0, y: 8}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -6}}
                transition={{duration: 0.16}}
                className="flex-1 overflow-y-auto px-4 sm:px-6 py-5"
              >
                <div className="max-w-2xl mx-auto space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white">
                        Calibrated Rubric Grader & Sorter
                      </h3>
                      <p className="text-xs font-semibold text-[#777777] dark:text-slate-400 mt-0.5">
                        Fast, probability-calibrated scoring powered by Decisions API.
                      </p>
                    </div>
                    <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F0F0F0] dark:bg-[#1B2B32] shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setDecideMode('answer-rubric');
                          setDecideResult(null);
                          setDecideError('');
                        }}
                        className={`px-3 h-8 rounded-lg text-xs font-extrabold cursor-pointer ${
                          decideMode === 'answer-rubric'
                            ? 'bg-white dark:bg-[#24363F] text-[#5E3FE0] dark:text-[#C5B7FF] shadow-xs'
                            : 'text-[#777777] dark:text-slate-400'
                        }`}
                      >
                        Grade Answer
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setDecideMode('question-router');
                          setDecideResult(null);
                          setDecideError('');
                        }}
                        className={`px-3 h-8 rounded-lg text-xs font-extrabold cursor-pointer ${
                          decideMode === 'question-router'
                            ? 'bg-white dark:bg-[#24363F] text-[#5E3FE0] dark:text-[#C5B7FF] shadow-xs'
                            : 'text-[#777777] dark:text-slate-400'
                        }`}
                      >
                        Sort Question
                      </button>
                    </div>
                  </div>

                  <form onSubmit={handleRunDecide} className="space-y-3">
                    {decideMode === 'answer-rubric' ? (
                      <>
                        <div>
                          <label className="block text-xs font-extrabold text-[#555555] dark:text-slate-300 mb-1">
                            Exam Question
                          </label>
                          <textarea
                            rows={2}
                            value={questionPrompt}
                            onChange={(e) => setQuestionPrompt(e.target.value)}
                            placeholder="e.g. State Newton’s Second Law of Motion and give its SI unit."
                            className="w-full rounded-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#FAFAFA] dark:bg-[#1B2B32] px-4 py-2.5 text-sm font-semibold text-[#3C3C3C] dark:text-white focus:outline-none focus:border-[#7B5CFF]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-extrabold text-[#555555] dark:text-slate-300 mb-1">
                            Your Answer
                          </label>
                          <textarea
                            rows={3}
                            value={studentAnswer}
                            onChange={(e) => setStudentAnswer(e.target.value)}
                            placeholder="Write your short answer here to score it against a 5-level exam rubric…"
                            className="w-full rounded-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#FAFAFA] dark:bg-[#1B2B32] px-4 py-2.5 text-sm font-semibold text-[#3C3C3C] dark:text-white focus:outline-none focus:border-[#7B5CFF]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-extrabold text-[#555555] dark:text-slate-300 mb-1">
                            Expected Key Point (optional)
                          </label>
                          <input
                            type="text"
                            value={referenceHint}
                            onChange={(e) => setReferenceHint(e.target.value)}
                            placeholder="e.g. F = ma, net force equals mass times acceleration, measured in Newtons (N)."
                            className="w-full h-11 rounded-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#FAFAFA] dark:bg-[#1B2B32] px-4 text-sm font-semibold text-[#3C3C3C] dark:text-white focus:outline-none focus:border-[#7B5CFF]"
                          />
                        </div>
                      </>
                    ) : (
                      <div>
                        <label className="block text-xs font-extrabold text-[#555555] dark:text-slate-300 mb-1">
                          Paste any Question or Study Note
                        </label>
                        <textarea
                          rows={4}
                          value={routerText}
                          onChange={(e) => setRouterText(e.target.value)}
                          placeholder="e.g. Calculate the pH of a 0.01 M HCl solution at 25°C."
                          className="w-full rounded-2xl border-2 border-[#E5E5E5] dark:border-[#2F4651] bg-[#FAFAFA] dark:bg-[#1B2B32] px-4 py-3 text-sm font-semibold text-[#3C3C3C] dark:text-white focus:outline-none focus:border-[#7B5CFF]"
                        />
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={decideBusy}
                      className="btn-3d btn-3d-purple w-full h-12 rounded-2xl font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {decideBusy ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Scoring…</span>
                        </>
                      ) : (
                        <>
                          <Zap className="w-4 h-4" />
                          <span>{decideMode === 'answer-rubric' ? 'Score My Answer' : 'Classify & Rate'}</span>
                        </>
                      )}
                    </button>
                  </form>

                  {decideError && (
                    <div className="p-3 rounded-2xl bg-[#FFDFE0] dark:bg-[#3A191B] border border-[#FF4B4B]/40 text-xs font-bold text-[#C62828] dark:text-[#FF9E9E] flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{decideError}</span>
                    </div>
                  )}

                  {/* Calibrated Output: Answer Rubric */}
                  {decideResult && decideResult.mode === 'answer-rubric' && (
                    <div className="rounded-3xl border-2 border-[#D4C8FF] dark:border-[#7B5CFF]/50 bg-[#F8F6FF] dark:bg-[#1E1A33] p-5 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {decideResult.answers.is_correct && (
                          <div className="p-4 rounded-2xl bg-white dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651]">
                            <div className="text-[11px] font-extrabold text-[#777777] dark:text-slate-400">
                              Correctness Probability
                            </div>
                            <div className="font-display font-bold text-3xl text-[#3C3C3C] dark:text-white mt-1 tabular-nums">
                              {Math.round(decideResult.answers.is_correct.noul * 100)}%
                            </div>
                            <div className="mt-2 h-2.5 bg-[#E5E5E5] dark:bg-[#24363F] rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  decideResult.answers.is_correct.noul >= 0.65
                                    ? 'bg-[#58CC02]'
                                    : decideResult.answers.is_correct.noul >= 0.4
                                      ? 'bg-[#FFC800]'
                                      : 'bg-[#FF4B4B]'
                                }`}
                                style={{width: `${Math.round(decideResult.answers.is_correct.noul * 100)}%`}}
                              />
                            </div>
                          </div>
                        )}

                        {decideResult.answers.rubric_score && (
                          <div className="p-4 rounded-2xl bg-white dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651]">
                            <div className="text-[11px] font-extrabold text-[#777777] dark:text-slate-400">
                              Rubric Score (0–4)
                            </div>
                            <div className="font-display font-bold text-3xl text-[#7B5CFF] mt-1 tabular-nums">
                              {decideResult.answers.rubric_score.score.toFixed(2)}
                              <span className="text-base text-[#777777] dark:text-slate-400"> / 4</span>
                            </div>
                            <div className="text-xs font-semibold text-[#555555] dark:text-slate-300 mt-1.5 leading-snug">
                              {
                                decideResult.answers.rubric_score.legend[
                                  String(Math.round(decideResult.answers.rubric_score.score))
                                ]
                              }
                            </div>
                          </div>
                        )}
                      </div>

                      {decideResult.answers.next_step && (
                        <div className="p-4 rounded-2xl bg-white dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651]">
                          <div className="text-[11px] font-extrabold text-[#777777] dark:text-slate-400">
                            Recommended Next Step
                          </div>
                          <div
                            className={`font-display font-bold text-lg mt-0.5 ${
                              NEXT_STEP_LABELS[decideResult.answers.next_step.choice]?.color ??
                              'text-[#3C3C3C] dark:text-white'
                            }`}
                          >
                            {NEXT_STEP_LABELS[decideResult.answers.next_step.choice]?.label ??
                              decideResult.answers.next_step.choice}
                          </div>
                          <div className="mt-3 space-y-1.5">
                            {Object.entries(decideResult.answers.next_step.probabilities)
                              .sort((a, b) => b[1] - a[1])
                              .map(([key, prob]) => (
                                <div key={key} className="flex items-center gap-2.5 text-xs">
                                  <span className="w-28 font-bold text-[#555555] dark:text-slate-300 truncate">
                                    {key.replace('_', ' ')}
                                  </span>
                                  <div className="flex-1 h-2 bg-[#E5E5E5] dark:bg-[#24363F] rounded-full overflow-hidden">
                                    <div
                                      className="h-full bg-[#7B5CFF] rounded-full"
                                      style={{width: `${Math.round(prob * 100)}%`}}
                                    />
                                  </div>
                                  <span className="w-9 text-right font-extrabold text-[#777777] dark:text-slate-300 tabular-nums">
                                    {Math.round(prob * 100)}%
                                  </span>
                                </div>
                              ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Calibrated Output: Question Router */}
                  {decideResult && decideResult.mode === 'question-router' && (
                    <div className="rounded-3xl border-2 border-[#B6E6FF] dark:border-[#1CB0F6]/50 bg-[#F0F9FF] dark:bg-[#132A36] p-5 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {decideResult.answers.is_exam_relevant && (
                          <div className="p-4 rounded-2xl bg-white dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651]">
                            <div className="text-[11px] font-extrabold text-[#777777] dark:text-slate-400">
                              Exam Relevance
                            </div>
                            <div className="font-display font-bold text-3xl text-[#1899D6] dark:text-[#5FD0FF] mt-1 tabular-nums">
                              {Math.round(decideResult.answers.is_exam_relevant.noul * 100)}%
                            </div>
                            <div className="mt-2 h-2.5 bg-[#E5E5E5] dark:bg-[#24363F] rounded-full overflow-hidden">
                              <div
                                className="h-full bg-[#1CB0F6] rounded-full"
                                style={{
                                  width: `${Math.round(decideResult.answers.is_exam_relevant.noul * 100)}%`,
                                }}
                              />
                            </div>
                          </div>
                        )}

                        {decideResult.answers.difficulty && (
                          <div className="p-4 rounded-2xl bg-white dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651]">
                            <div className="text-[11px] font-extrabold text-[#777777] dark:text-slate-400">
                              Difficulty (0–3)
                            </div>
                            <div className="font-display font-bold text-3xl text-[#FF9600] mt-1 tabular-nums">
                              {decideResult.answers.difficulty.score.toFixed(2)}
                              <span className="text-base text-[#777777] dark:text-slate-400"> / 3</span>
                            </div>
                            <div className="text-xs font-semibold text-[#555555] dark:text-slate-300 mt-1.5 leading-snug">
                              {
                                decideResult.answers.difficulty.legend[
                                  String(Math.round(decideResult.answers.difficulty.score))
                                ]
                              }
                            </div>
                          </div>
                        )}
                      </div>

                      {decideResult.answers.subject && (
                        <div className="p-4 rounded-2xl bg-white dark:bg-[#131F24] border border-[#E5E5E5] dark:border-[#2F4651]">
                          <div className="text-[11px] font-extrabold text-[#777777] dark:text-slate-400">
                            Best Matching Subject
                          </div>
                          <div className="font-display font-bold text-xl text-[#3C3C3C] dark:text-white mt-0.5">
                            {SUBJECT_LABELS[decideResult.answers.subject.choice] ??
                              decideResult.answers.subject.choice}
                          </div>
                          <div className="mt-3 space-y-1.5">
                            {Object.entries(decideResult.answers.subject.probabilities)
                              .sort((a, b) => b[1] - a[1])
                              .slice(0, 4)
                              .map(([key, prob]) => (
                                <div key={key} className="flex items-center gap-2.5 text-xs">
                                  <span className="w-24 font-bold text-[#555555] dark:text-slate-300">
                                    {SUBJECT_LABELS[key] ?? key}
                                  </span>
                                  <div className="flex-1 h-2 bg-[#E5E5E5] dark:bg-[#24363F] rounded-full overflow-hidden">
                                    <div
                                      className="h-full bg-[#1CB0F6] rounded-full"
                                      style={{width: `${Math.round(prob * 100)}%`}}
                                    />
                                  </div>
                                  <span className="w-9 text-right font-extrabold text-[#777777] dark:text-slate-300 tabular-nums">
                                    {Math.round(prob * 100)}%
                                  </span>
                                </div>
                              ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}
